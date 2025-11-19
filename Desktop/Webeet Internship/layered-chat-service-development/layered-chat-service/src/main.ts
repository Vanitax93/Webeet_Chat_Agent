import { createApp } from './bootstrap/server';

const port = 3000;

const app = createApp();

app.listen({ port }, function (err, address) {
    if (err) {
        app.log.error(err);
        process.exit(1);
    }
    console.log(`🚀 Server running at ${address}`);
});
