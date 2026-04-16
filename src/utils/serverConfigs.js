import os from 'os';
function getLocalIPv4Address() {
    const interfaces = os.networkInterfaces();
    for (const name of Object.keys(interfaces)) {
        for (const net of interfaces[name]) {
            // Skip over non-IPv4 and internal (localhost) addresses
            if (net.family === 'IPv4' && !net.internal) {
                return net.address;
            }
        }
    }
    return '127.0.0.1'; // Fallback to localhost if no address found
}

const SERVER_CONFIGS = {
    PORT: process.env.PORT || 5000,
    API_PREFIX: process.env.API_PREFIX || "/api/v1",
    HOST: getLocalIPv4Address(),
};
export default SERVER_CONFIGS;