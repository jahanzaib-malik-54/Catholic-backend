export const isValidUnixTimestamp = (value) => {
    const _seconds = parseInt(value);
    return !isNaN(_seconds) && _seconds > 0;
};

export const isValidDate = (value) => {
    const date = new Date(value);
    return !isNaN(date.getTime());
};

export const createExpiryTimestamp = (expiry) => {
    const regex = /^(\d+)([smhd])$/i;

    const match = expiry.match(regex);

    if (!match) {
        throw new Error("Invalid expiry format. Expected formats: '10s', '10m', '10h', '12d'");
    }

    const value = parseInt(match[1], 10);
    let unit = match[2].toLowerCase();

    let milliseconds;

    switch (unit) {
        case 's':
            milliseconds = value * 1000;
            break;
        case 'm':
            milliseconds = value * 60 * 1000;
            break;
        case 'h':
            milliseconds = value * 60 * 60 * 1000;
            break;
        case 'd':
            milliseconds = value * 24 * 60 * 60 * 1000;
            break;
        default:
            throw new Error(`Unsupported time unit: ${unit}`);
    }

    return Date.now() + milliseconds;
};
