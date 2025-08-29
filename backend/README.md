# Backend (FastAPI + boto3)

## Setup

1. Create a venv and install deps
```bash
python -m venv .venv
. .venv/Scripts/activate
pip install -r requirements.txt
```

2. Configure AWS credentials (one of):
- Environment variables `AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY`, optional `AWS_SESSION_TOKEN`
- Or use AWS CLI configured profile
- Or run on an EC2 with proper IAM role

3. Optional environment overrides
```bash
setx AWS_REGION ap-south-1
setx AMI_ID ami-0144277607031eca2
setx INSTANCE_TYPE t3.micro
setx KEY_NAME first_key
```

4. Run server
```bash
uvicorn app.main:app --reload --port 8000
```

## Endpoints
- POST /api/ec2/launch → { instanceId, state }
- POST /api/ec2/stop → body { instanceId }
- GET /api/ec2/status?instanceId=... → { instanceId, state }



