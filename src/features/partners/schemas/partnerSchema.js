import * as yup from "yup";

export const partnerSchema = yup.object({
  company: yup
    .string()
    .trim()
    .required("შეიყვანე კომპანიის ან ობიექტის სახელი")
    .min(2, "მინიმუმ 2 სიმბოლო"),
  contactName: yup
    .string()
    .required("საკონტაქტო პირის ველის შევსება აუცილებელია")
    .matches(/^[ა-ჰa-zA-Z\s]+$/, "გამოიყენე მხოლოდ ქართული ან ინგლისური ასოები")
    .test(
      "min-letters",
      "საკონტაქტო პირის სახელი უნდა შეიცავდეს მინიმუმ 3 ასოს",
      (value) => (value?.replace(/\s/g, "").length ?? 0) >= 3,
    ),
  email: yup
    .string()
    .trim()
    .email("შეიყვანე სწორი ელფოსტა")
    .required("ელფოსტა აუცილებელია"),
  message: yup
    .string()
    .trim()
    .required("დაწერე შეტყობინება")
    .min(10, "შეტყობინება უნდა შეიცავდეს მინიმუმ 10 სიმბოლოს"),
});
