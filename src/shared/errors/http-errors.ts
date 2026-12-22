import { AppError } from "./app-error.js";

export class BadRequest extends AppError{
  constructor(message = "Bad Request"){
    super(message, 400, "BAD_REQUEST");
  }
}

export class Unauthorized extends AppError{
  constructor(message = "Unauthorized"){
    super(message, 401, "Unauthorized");
  }
}

export class ForbiddenError extends AppError{
  constructor(message = "Forbidden"){
    super(message, 403, "FORBIDDEN");
  }
}

export class NotFoundError extends AppError{
  constructor(message = "Resource Not found"){
    super(message, 404, "NOT_FOUND");
  }
}

export class ConflictError extends AppError{
  constructor(message = "Resource already exists"){
    super(message, 409, "CONFLICT");
  }
}