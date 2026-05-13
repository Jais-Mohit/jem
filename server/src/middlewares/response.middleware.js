const { ApiResponse } = require("../utils/ApiResponse");

const responseHandler = (req, res, next) => {
    // 200 OK
    res.success = (data = null, message = "Success") => {
        return res.status(200).json(new ApiResponse(200, data, message));
    };

    // 201 Created
    res.created = (data = null, message = "Created successfully") => {
        return res.status(201).json(new ApiResponse(201, data, message));
    };

    // 204 No Content
    res.noContent = () => {
        return res.status(204).send();
    };

    // 400 Bad Request
    res.badRequest = (message = "Bad Request", errors = []) => {
        return res.status(400).json({
            statusCode: 400,
            data: null,
            message: message,
            success: false,
            errors: errors
        });
    };

    // 401 Unauthorized
    res.unauthorized = (message = "Unauthorized", errors = []) => {
        return res.status(401).json({
            statusCode: 401,
            data: null,
            message: message,
            success: false,
            errors: errors
        });
    };

    // 403 Forbidden
    res.forbidden = (message = "Forbidden", errors = []) => {
        return res.status(403).json({
            statusCode: 403,
            data: null,
            message: message,
            success: false,
            errors: errors
        });
    };

    // 404 Not Found
    res.notFound = (message = "Resource not found", errors = []) => {
        return res.status(404).json({
            statusCode: 404,
            data: null,
            message: message,
            success: false,
            errors: errors
        });
    };

    // 409 Conflict
    res.conflict = (message = "Conflict", errors = []) => {
        return res.status(409).json({
            statusCode: 409,
            data: null,
            message: message,
            success: false,
            errors: errors
        });
    };

    // 500 Internal Server Error
    res.internalServerError = (message = "Internal Server Error", errors = []) => {
        return res.status(500).json({
            statusCode: 500,
            data: null,
            message: message,
            success: false,
            errors: errors
        });
    };

    next();
};

module.exports = { responseHandler };
