const { Client, LocalAuth, MessageMedia } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');
const path = require('path');

const client = new Client({
    authStrategy: new LocalAuth(),
    puppeteer: { headless: true }
});

// Mostrar el QR para iniciar sesión
client.on('qr', qr => {
    qrcode.generate(qr, { small: true });
});

// Confirmar inicio de sesión
client.on('ready', () => {
    console.log('✅ Bot conectado correctamente.');
});

// Escuchar mensajes entrantes
client.on('message', async message => {
    console.log(`📩 Mensaje recibido de ${message.from}: ${message.body}`);

    if (message.body === '/archivo') {
        const filePath = path.join(__dirname, 'archivo.apk'); // Cambia por tu archivo
        const media = MessageMedia.fromFilePath(filePath);
        await client.sendMessage(message.from, media, { caption: 'Aquí tienes tu archivo 📎' });
        console.log('📤 Archivo enviado.');
    }
});

client.initialize();
