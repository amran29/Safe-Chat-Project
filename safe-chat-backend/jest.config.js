/** @type {import('ts-jest').JestConfigWithTsJest} */
module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'node',
  // 👇 هذا السطر هو السر: نخبره بتجاهل ملفات قواعد البيانات من الحساب
  coveragePathIgnorePatterns: [
    "/node_modules/",
    "/src/repositories/", 
    "/src/database/",
    "/src/models/"
  ]
};