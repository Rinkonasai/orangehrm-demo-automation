// Reads a value from .env, and says which one is missing instead of failing later at login
function readEnv(name: string): string {
    const value = process.env[name];
    if (!value) {
        throw new Error(`${name} is not set. Copy .env.example to .env and fill it in.`);
    }
    return value;
}

export const admin = {
    username: readEnv('ADMIN_USERNAME'),
    password: readEnv('ADMIN_PASSWORD'),
};
