import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Cloud, Play, Square, Server } from 'lucide-react';

const AWSProjects = () => {
  const [isLaunching, setIsLaunching] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const [instanceStatus, setInstanceStatus] = useState<'running' | 'stopped' | 'pending' | 'stopping'>('stopped');
  const [instanceId, setInstanceId] = useState<string | null>(null);
  const [subnetId, setSubnetId] = useState<string>('');
  const [securityGroupIds, setSecurityGroupIds] = useState<string>('');

  const handleLaunchInstance = async () => {
    try {
      setIsLaunching(true);
      setInstanceStatus('pending');
      const payload: { subnetId?: string; securityGroupIds?: string[] } = {};
      if (subnetId.trim()) payload.subnetId = subnetId.trim();
      if (securityGroupIds.trim()) {
        payload.securityGroupIds = securityGroupIds.split(',').map(s => s.trim()).filter(Boolean);
      }
      const resp = await fetch('/api/ec2/launch', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (!resp.ok) {
        let message = `Launch failed: ${resp.status}`;
        try {
          const body = await resp.json();
          if (body && body.detail) message += ` - ${body.detail}`;
        } catch (_) {
          try { message += ` - ${await resp.text()}`; } catch (_) {}
        }
        throw new Error(message);
      }
      const data = await resp.json();
      setInstanceId(data.instanceId ?? null);
      // API returns initial state; treat anything non-stopped as running for UI brevity
      const state = (data.state as string) || 'running';
      setInstanceStatus(state === 'stopped' ? 'stopped' : 'running');
    } catch (e: any) {
      console.error(e);
      setInstanceStatus('stopped');
      setInstanceId(null);
      alert(e?.message || 'Failed to launch instance. Check backend logs and AWS credentials.');
    } finally {
      setIsLaunching(false);
    }
  };

  const handleCloseInstance = async () => {
    if (!instanceId) return;
    try {
      setIsClosing(true);
      setInstanceStatus('stopping');
      const resp = await fetch('/api/ec2/stop', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ instanceId })
      });
      if (!resp.ok) {
        let message = `Stop failed: ${resp.status}`;
        try {
          const body = await resp.json();
          if (body && body.detail) message += ` - ${body.detail}`;
        } catch (_) {
          try { message += ` - ${await resp.text()}`; } catch (_) {}
        }
        throw new Error(message);
      }
      // Optionally read state = (await resp.json()).state
      setInstanceStatus('stopped');
      setInstanceId(null);
    } catch (e: any) {
      console.error(e);
      alert(e?.message || 'Failed to stop instance.');
    } finally {
      setIsClosing(false);
    }
  };

  return (
    <div className="min-h-screen px-4 sm:px-6 lg:px-8 pt-20 pb-12">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center mb-6">
            <Cloud size={60} className="text-orange-400 mr-4" />
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-orange-400 to-red-500 bg-clip-text text-transparent">
              AWS Projects
            </h1>
          </div>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Amazon Web Services cloud computing solutions and EC2 instance management
          </p>
        </motion.div>

        {/* EC2 Management Panel */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="bg-gray-900/50 backdrop-blur-lg rounded-2xl border border-gray-800 p-8 shadow-2xl"
        >
          <div className="flex items-center mb-8">
            <Server size={32} className="text-orange-400 mr-3" />
            <h2 className="text-3xl font-bold text-white">EC2 Instance Manager</h2>
          </div>

          {/* Instance Status */}
          <div className="mb-8 p-6 bg-gray-800/50 rounded-xl border border-gray-700">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-semibold text-white">Instance Status</h3>
              <div className={`flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                instanceStatus === 'running' 
                  ? 'bg-green-900/50 text-green-400 border border-green-800' 
                  : 'bg-red-900/50 text-red-400 border border-red-800'
              }`}>
                <div className={`w-2 h-2 rounded-full mr-2 ${
                  instanceStatus === 'running' ? 'bg-green-400 animate-pulse' : 'bg-red-400'
                }`} />
                {instanceStatus === 'running' ? 'Running' : 'Stopped'}
              </div>
            </div>
            <div className="grid md:grid-cols-2 gap-4 text-sm text-gray-400">
              {instanceStatus === 'running' && instanceId && (
                <div>
                  <span className="font-medium">Instance ID:</span> {instanceId}
                </div>
              )}
              <div>
                <span className="font-medium">Instance Type:</span> t3.micro
              </div>
              <div>
                <span className="font-medium">Region:</span> ap-south-1
              </div>
              <div>
                <span className="font-medium">Key Pair:</span> first_key
              </div>
            </div>
          </div>

          {/* Optional Network Parameters */}
          <div className="grid md:grid-cols-2 gap-4 mb-8">
            <input
              value={subnetId}
              onChange={e => setSubnetId(e.target.value)}
              placeholder="Subnet ID (optional)"
              className="w-full rounded-lg bg-gray-800/60 border border-gray-700 px-4 py-2 text-sm text-gray-200 focus:outline-none focus:border-gray-500"
            />
            <input
              value={securityGroupIds}
              onChange={e => setSecurityGroupIds(e.target.value)}
              placeholder="Security Group IDs, comma-separated (optional)"
              className="w-full rounded-lg bg-gray-800/60 border border-gray-700 px-4 py-2 text-sm text-gray-200 focus:outline-none focus:border-gray-500"
            />
          </div>

          {/* Control Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleLaunchInstance}
              disabled={isLaunching || instanceStatus === 'running'}
              className={`flex items-center justify-center px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300 ${
                instanceStatus === 'running'
                  ? 'bg-gray-600 text-gray-400 cursor-not-allowed'
                  : 'bg-gradient-to-r from-green-600 to-emerald-600 text-white hover:from-green-500 hover:to-emerald-500 shadow-lg hover:shadow-xl'
              }`}
            >
              {isLaunching ? (
                <>
                  <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white mr-3"></div>
                  Launching...
                </>
              ) : (
                <>
                  <Play size={24} className="mr-3" />
                  Launch Instance
                </>
              )}
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleCloseInstance}
              disabled={isClosing || instanceStatus === 'stopped'}
              className={`flex items-center justify-center px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300 ${
                instanceStatus === 'stopped'
                  ? 'bg-gray-600 text-gray-400 cursor-not-allowed'
                  : 'bg-gradient-to-r from-red-600 to-pink-600 text-white hover:from-red-500 hover:to-pink-500 shadow-lg hover:shadow-xl'
              }`}
            >
              {isClosing ? (
                <>
                  <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white mr-3"></div>
                  Stopping...
                </>
              ) : (
                <>
                  <Square size={24} className="mr-3" />
                  Close Instance
                </>
              )}
            </motion.button>
          </div>

          {/* Features List */}
          <div className="mt-12 grid md:grid-cols-2 gap-6">
            <div className="p-6 bg-gray-800/30 rounded-xl border border-gray-700">
              <h3 className="text-xl font-semibold text-white mb-4">Key Features</h3>
              <ul className="space-y-2 text-gray-300">
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-orange-400 rounded-full mr-3"></div>
                  One-click instance launch
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-orange-400 rounded-full mr-3"></div>
                  Real-time status monitoring
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-orange-400 rounded-full mr-3"></div>
                  Secure key pair management
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-orange-400 rounded-full mr-3"></div>
                  Cost-optimized t2.micro instances
                </li>
              </ul>
            </div>

            <div className="p-6 bg-gray-800/30 rounded-xl border border-gray-700">
              <h3 className="text-xl font-semibold text-white mb-4">Use Cases</h3>
              <ul className="space-y-2 text-gray-300">
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-green-400 rounded-full mr-3"></div>
                  Development environments
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-green-400 rounded-full mr-3"></div>
                  Testing applications
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-green-400 rounded-full mr-3"></div>
                  Learning AWS services
                </li>
                <li className="flex items-center">
                  <div className="w-2 h-2 bg-green-400 rounded-full mr-3"></div>
                  Small-scale deployments
                </li>
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default AWSProjects;