export const emailRegex =
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const validateRegister = (form) => {
  const errors = {};

  if (!form.username || form.username.length < 3)
    errors.username = "Username min 3 chars";

  if (!emailRegex.test(form.email))
    errors.email = "Invalid email";

  if (!form.password || form.password.length < 6)
    errors.password = "Password min 6 chars";

  if (!form.fullName || form.fullName.length < 2)
    errors.fullName = "Enter full name";

  return errors;
};

export const validateLogin = (form) => {
  const errors = {};

  if (!emailRegex.test(form.email))
    errors.email = "Invalid email";

  if (!form.password)
    errors.password = "Password required";

  return errors;
};