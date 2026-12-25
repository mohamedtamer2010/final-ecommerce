import * as yup from "yup";

export const emailRule = yup.string().required("Email is required").email("Enter a valid email address");

export const strongPassword = yup
  .string()
  .required("Password is required")
  .min(8, "At least 8 characters")
  .matches(/[A-Z]/, "Add at least one uppercase letter")
  .matches(/[a-z]/, "Add at least one lowercase letter")
  .matches(/[0-9]/, "Add at least one number");

export const sameAs = (field: string) =>
  yup.string().required("Please confirm your password").oneOf([yup.ref(field)], "Passwords do not match");

export const egyptPhone = yup
  .string()
  .required("Phone number is required")
  .matches(/^01[0125][0-9]{8}$/, "Enter a valid Egyptian phone number");
