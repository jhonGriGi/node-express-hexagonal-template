import type { NextFunction, Request, Response } from 'express';
import { asyncHandler } from '@api/middlewares/async-handler';
import { describe, expect, it, jest } from '@jest/globals';

describe('asynchandler', () => {
    it('should call next with error when promise rejects', async () => {
        const error = new Error('Test error');
        const handler = asyncHandler(async () => {
            throw error;
        });

        const req = {} as Request;
        const res = {} as Response;
        const next = jest.fn() as unknown as NextFunction;

        await handler(req, res, next);

        expect(next).toHaveBeenCalledWith(error);
    });

    it('should not call next when promise resolves', async () => {
        const handler = asyncHandler(async (req, res) => {
            res.json({ success: true });
        });

        const req = {} as Request;
        const res = { json: jest.fn() } as unknown as Response;
        const next = jest.fn() as unknown as NextFunction;

        await handler(req, res, next);

        expect(next).not.toHaveBeenCalled();
        expect(res.json).toHaveBeenCalledWith({ success: true });
    });
});
