/*
 * For a detailed explanation regarding each configuration property and type check, visit:
 * https://jestjs.io/docs/configuration
 */

export default {
    preset: 'ts-jest',
    testEnvironment: 'node',
    transform: {
        '^.+\\.ts?$': 'ts-jest',
    },
    clearMocks: true,
    collectCoverage: true,
    coverageDirectory: 'coverage',
    coverageProvider: 'v8',
    collectCoverageFrom: [
        'src/**/*.ts',
        '!src/index.ts',
        '!src/config/**',
        '!src/**/*.interface.ts',
        '!src/entry-points/api/app.ts',
        '!<rootDir>/node_modules/',
    ],
    testMatch: ['<rootDir>/tests/**/*.test.ts'],
    modulePathIgnorePatterns: [],
    moduleNameMapper: {
        '^@contexts/(.*)$': '<rootDir>/src/contexts/$1',
        '^@api/(.*)$': '<rootDir>/src/entry-points/api/$1',
        '^@shared/(.*)$': '<rootDir>/src/shared/$1',
        '^@config/(.*)$': '<rootDir>/src/config/$1',
    },
};
