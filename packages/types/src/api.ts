export type ApiErrorCode = 'NOT_FOUND' | 'METHOD_NOT_ALLOWED' | 'INVALID_CONFIG';

export interface ApiSuccess<T> {
  ok: true;
  data: T;
  requestId: string;
}

export interface ApiFailure {
  ok: false;
  error: { code: ApiErrorCode; message: string };
  requestId: string;
}

export type ApiResponse<T> = ApiSuccess<T> | ApiFailure;

export interface HealthStatus {
  status: 'healthy';
}
