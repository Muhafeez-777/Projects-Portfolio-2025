import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Terminal, Menu, Shield, Server } from 'lucide-react';

const SSH = () => {
  const [selectedInterface, setSelectedInterface] = useState('menu');
  const [terminalCommand, setTerminalCommand] = useState('');
  const [terminalOutput, setTerminalOutput] = useState(['Welcome to SSH Terminal Interface', '$ ']);

  const menuOptions = [
    { id: 1, name: 'System Information', command: 'uname -a' },
    { id: 2, name: 'List Processes', command: 'ps aux' },
    { id: 3, name: 'Disk Usage', command: 'df -h' },
    { id: 4, name: 'Memory Usage', command: 'free -m' },
    { id: 5, name: 'Network Configuration', command: 'ifconfig' },
    { id: 6, name: 'System Uptime', command: 'uptime' }
  ];

  const executeCommand = (command: string) => {
    const responses: { [key: string]: string } = {
      'uname -a': 'Linux server 5.4.0-74-generic #83-Ubuntu x86_64 GNU/Linux',
      'ps aux': 'USER       PID %CPU %MEM    VSZ   RSS TTY      STAT START   TIME COMMAND\nroot         1  0.0  0.1 225468  9424 ?        Ss   10:00   0:01 /sbin/init',
      'df -h': 'Filesystem      Size  Used Avail Use% Mounted on\n/dev/sda1        20G  8.5G   11G  45% /',
      'free -m': 'total        used        free      shared  buff/cache   available\nMem:           3943        1580        1234         123        1128        2086',
      'ifconfig': 'eth0: flags=4163<UP,BROADCAST,RUNNING,MULTICAST>  mtu 1500\n        inet 192.168.1.100  netmask 255.255.255.0',
      'uptime': ' 14:30:25 up 4 days,  3:20,  2 users,  load average: 0.15, 0.25, 0.30'
    };

    const output = responses[command] || `Command '${command}' executed successfully.`;
    setTerminalOutput(prev => [...prev.slice(0, -1), `$ ${command}`, output, '$ ']);
  };

  const handleTerminalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (terminalCommand.trim()) {
      executeCommand(terminalCommand.trim());
      setTerminalCommand('');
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
            <Terminal size={60} className="text-green-400 mr-4" />
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-green-400 to-blue-500 bg-clip-text text-transparent">
              SSH Login and Execution
            </h1>
          </div>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8">
            It is a platform which allows you to access your system remotely. It also offers a menu-based interface 
            that allows you to perform tasks without knowing a single command.
          </p>

          {/* Interface Selector */}
          <div className="flex justify-center space-x-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedInterface('menu')}
              className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
                selectedInterface === 'menu'
                  ? 'bg-gradient-to-r from-green-500 to-emerald-600 text-white shadow-lg'
                  : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
              }`}
            >
              <Menu size={20} className="inline mr-2" />
              Menu Based
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedInterface('terminal')}
              className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
                selectedInterface === 'terminal'
                  ? 'bg-gradient-to-r from-blue-500 to-cyan-600 text-white shadow-lg'
                  : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
              }`}
            >
              <Terminal size={20} className="inline mr-2" />
              Terminal
            </motion.button>
          </div>
        </motion.div>

        {/* Interface Content */}
        <motion.div
          key={selectedInterface}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="bg-gray-900/50 backdrop-blur-lg rounded-2xl border border-gray-800 p-8 shadow-2xl"
        >
          {selectedInterface === 'menu' ? (
            <>
              <div className="flex items-center mb-8">
                <Menu size={32} className="text-green-400 mr-3" />
                <h2 className="text-3xl font-bold text-white">Menu Based Interface</h2>
              </div>
              
              <div className="grid md:grid-cols-2 gap-4">
                {menuOptions.map((option) => (
                  <motion.button
                    key={option.id}
                    whileHover={{ scale: 1.02, backgroundColor: 'rgba(34, 197, 94, 0.1)' }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => executeCommand(option.command)}
                    className="p-6 bg-gray-800/50 rounded-xl border border-gray-700 text-left hover:border-green-500 transition-all duration-300"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="text-white font-semibold text-lg mb-2">{option.name}</h3>
                        <code className="text-green-400 text-sm">{option.command}</code>
                      </div>
                      <Server size={24} className="text-green-400" />
                    </div>
                  </motion.button>
                ))}
              </div>

              {/* Output Display for Menu */}
              {terminalOutput.length > 2 && (
                <div className="mt-8 p-6 bg-black rounded-xl border border-gray-700">
                  <div className="flex items-center mb-4">
                    <Shield size={20} className="text-green-400 mr-2" />
                    <span className="text-green-400 font-mono">Output</span>
                  </div>
                  <div className="font-mono text-sm text-green-300 whitespace-pre-wrap max-h-64 overflow-y-auto">
                    {terminalOutput.slice(-10).map((line, index) => (
                      <div key={index}>{line}</div>
                    ))}
                  </div>
                </div>
              )}
            </>
          ) : (
            <>
              <div className="flex items-center mb-8">
                <Terminal size={32} className="text-blue-400 mr-3" />
                <h2 className="text-3xl font-bold text-white">Terminal Interface</h2>
              </div>

              {/* Terminal Window */}
              <div className="bg-black rounded-xl border border-gray-700 overflow-hidden">
                {/* Terminal Header */}
                <div className="bg-gray-800 px-4 py-2 flex items-center">
                  <div className="flex space-x-2">
                    <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                    <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  </div>
                  <div className="ml-4 text-gray-300 text-sm font-mono">SSH Terminal</div>
                </div>

                {/* Terminal Content */}
                <div className="p-6 h-96 overflow-y-auto">
                  <div className="font-mono text-sm text-green-300 whitespace-pre-wrap">
                    {terminalOutput.map((line, index) => (
                      <div key={index} className={line.startsWith('$') ? 'text-blue-300' : 'text-green-300'}>
                        {line}
                      </div>
                    ))}
                  </div>

                  {/* Command Input */}
                  <form onSubmit={handleTerminalSubmit} className="flex items-center mt-2">
                    <span className="text-blue-300 font-mono mr-2">$</span>
                    <input
                      type="text"
                      value={terminalCommand}
                      onChange={(e) => setTerminalCommand(e.target.value)}
                      className="flex-1 bg-transparent text-green-300 font-mono outline-none"
                      placeholder="Enter command..."
                      autoFocus
                    />
                  </form>
                </div>
              </div>

              {/* Quick Commands */}
              <div className="mt-6">
                <h3 className="text-white font-semibold mb-4">Quick Commands:</h3>
                <div className="flex flex-wrap gap-2">
                  {menuOptions.map((option) => (
                    <motion.button
                      key={option.id}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => executeCommand(option.command)}
                      className="px-3 py-1 bg-gray-700 hover:bg-gray-600 text-green-400 font-mono text-sm rounded transition-colors"
                    >
                      {option.command}
                    </motion.button>
                  ))}
                </div>
              </div>
            </>
          )}
        </motion.div>
      </div>
    </div>
  );
};

export default SSH;