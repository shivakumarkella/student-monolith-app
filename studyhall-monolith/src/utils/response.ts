export const Success = (data: any, message = 'Success') => ({
  success: true,
  message,
  data
});

export const Failure = (message = 'Failure', code = 400) => ({
  success: false,
  message,
  code
});
