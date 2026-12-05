module.exports = {
    apps: [{
        name: 'gw2-bosses-notifier',
        script: './server.js',
        watch: true,
        ignore_watch: [
            'seleccion.json',
            'node_modules'
        ]
    }]
};