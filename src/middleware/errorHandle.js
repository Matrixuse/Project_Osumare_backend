
export function errorHandle(error, req, res, next) {
    if(res.headersSent) return next(error);

    const malformedJson = error && error.type === 'entity.parse.failed' ? true : false;
    const status = malformedJson ? 400 : error.status || error.statusCode || 500;
    const safeStatus = status >= 400 && status <=599 ? status : 500;
    const message = malformedJson ? 'Malformed JSON req body' : safeStatus === 500 ? 'Internal server error' : error.message || 'Request failed';

    if(safeStatus === 500) console.error(error);

    res.status(safeStatus).json({
        error: {
            message,
            ...(error.details ? { details: error.details } : {}),
        },
    });
}