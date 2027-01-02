export const NETWORK_ERROR_MESSAGE = 'Cannot reach the server. Please try again.';

const MESSAGES: Record<number, string> = {
    401: 'Please log in again.',
    403: "You don't have permission to do that.",
    404: 'We could not find that.',
    413: 'That file is too large.'
};
export function friendlyMessage(status: number, serverMessage?: string | null, overrides: Partial<Record<number, string>> = {}) {
    if ((status === 400 || status === 409) && serverMessage) return serverMessage;
    const override = overrides[status];
    if (override) return override;

    const known = MESSAGES[status];
    if (known) return known;

    if (status >= 500) return 'Something went wrong on our side. Please try again.';
    return 'Something went wrong. Please try again.';
}

export async function getErrorMessage(
    res: Response,
    overrides: Partial<Record<number, string>> = {}
): Promise<string> {
    const body = await res.json().catch(() => null);      // the body might not be JSON
    return friendlyMessage(res.status, body?.error?.message, overrides);
}