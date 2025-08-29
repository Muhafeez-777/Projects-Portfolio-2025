from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import boto3
from botocore.exceptions import BotoCoreError, ClientError
import os
import traceback


app = FastAPI(title="EC2 Manager API")

app.add_middleware(
  CORSMiddleware,
  allow_origins=["*"],  # tighten in production
  allow_credentials=True,
  allow_methods=["*"],
  allow_headers=["*"],
)


AWS_REGION = os.getenv("AWS_REGION", "ap-south-1")
AMI_ID = os.getenv("AMI_ID", "ami-0144277607031eca2")
INSTANCE_TYPE = os.getenv("INSTANCE_TYPE", "t3.micro")
KEY_NAME = os.getenv("KEY_NAME", "first_key")


def get_ec2_client():
  return boto3.client("ec2", region_name=AWS_REGION)


class LaunchRequest(BaseModel):
  subnetId: str | None = None
  securityGroupIds: list[str] | None = None


class LaunchResponse(BaseModel):
  instanceId: str
  state: str


class StopRequest(BaseModel):
  instanceId: str


class StatusResponse(BaseModel):
  instanceId: str
  state: str


@app.get("/api/aws/whoami")
def whoami():
  try:
    sts = boto3.client("sts", region_name=AWS_REGION)
    ident = sts.get_caller_identity()
    return {
      "account": ident.get("Account"),
      "arn": ident.get("Arn"),
      "userId": ident.get("UserId"),
      "region": AWS_REGION
    }
  except Exception as e:
    print("[WHOAMI ERROR]", repr(e))
    traceback.print_exc()
    raise HTTPException(status_code=500, detail=str(e))


@app.post("/api/ec2/launch", response_model=LaunchResponse)
def launch_instance(body: LaunchRequest | None = None):
  try:
    ec2 = get_ec2_client()
    params = {
      "ImageId": AMI_ID,
      "InstanceType": INSTANCE_TYPE,
      "MinCount": 1,
      "MaxCount": 1,
      "KeyName": KEY_NAME,
    }
    if body and body.subnetId:
      params["SubnetId"] = body.subnetId
    if body and body.securityGroupIds:
      params["SecurityGroupIds"] = body.securityGroupIds
    resp = ec2.run_instances(**params)
    instance = resp["Instances"][0]
    instance_id = instance["InstanceId"]
    state = instance["State"]["Name"]
    return {"instanceId": instance_id, "state": state}
  except ClientError as e:
    print("[EC2 LAUNCH ClientError]", repr(e))
    traceback.print_exc()
    err = e.response.get("Error", {})
    code = err.get("Code", "ClientError")
    msg = err.get("Message", str(e))
    raise HTTPException(status_code=500, detail=f"{code}: {msg}")
  except BotoCoreError as e:
    print("[EC2 LAUNCH BotoCoreError]", repr(e))
    traceback.print_exc()
    raise HTTPException(status_code=500, detail=f"BotoCoreError: {str(e)}")


@app.post("/api/ec2/stop")
def stop_instance(req: StopRequest):
  try:
    ec2 = get_ec2_client()
    resp = ec2.stop_instances(InstanceIds=[req.instanceId])
    state = resp["StoppingInstances"][0]["CurrentState"]["Name"]
    return {"state": state}
  except ClientError as e:
    print("[EC2 STOP ClientError]", repr(e))
    traceback.print_exc()
    err = e.response.get("Error", {})
    code = err.get("Code", "ClientError")
    msg = err.get("Message", str(e))
    raise HTTPException(status_code=500, detail=f"{code}: {msg}")
  except BotoCoreError as e:
    print("[EC2 STOP BotoCoreError]", repr(e))
    traceback.print_exc()
    raise HTTPException(status_code=500, detail=f"BotoCoreError: {str(e)}")


@app.get("/api/ec2/status", response_model=StatusResponse)
def get_status(instanceId: str):
  try:
    ec2 = get_ec2_client()
    resp = ec2.describe_instances(InstanceIds=[instanceId])
    reservations = resp.get("Reservations", [])
    if not reservations or not reservations[0]["Instances"]:
      raise HTTPException(status_code=404, detail="Instance not found")
    instance = reservations[0]["Instances"][0]
    state = instance["State"]["Name"]
    return {"instanceId": instanceId, "state": state}
  except ClientError as e:
    print("[EC2 STATUS ClientError]", repr(e))
    traceback.print_exc()
    err = e.response.get("Error", {})
    code = err.get("Code", "ClientError")
    msg = err.get("Message", str(e))
    raise HTTPException(status_code=500, detail=f"{code}: {msg}")
  except BotoCoreError as e:
    print("[EC2 STATUS BotoCoreError]", repr(e))
    traceback.print_exc()
    raise HTTPException(status_code=500, detail=f"BotoCoreError: {str(e)}")


