import * as Yup from "yup";

const panRegex = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;
const cinRegex = /^[UL]{1}[0-9]{5}[A-Za-z]{2}[0-9]{4}[A-Za-z]{3}[0-9]{6}$/;

export const emailRegex =
  /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/i;

export const emailValidation = Yup.string()
  .nullable()
  .test('email-format', 'Invalid email format (e.g. user@example.com)', function (value) {
    if (!value || value.trim() === '') return true;

    const trimmedValue = value.trim();

    // Basic email structure check
    if (!emailRegex.test(trimmedValue)) return false;

    // Domain-specific typo check
    const domain = trimmedValue.split('@')[1]?.toLowerCase();
    const commonTypos = ['gamil.com', 'gmial.com', 'gnail.com'];
    if (domain && commonTypos.includes(domain)) {
      return this.createError({
        message: `Did you mean "gmail.com"?`,
        path: this.path,
      });
    }

    return true;
  });

export const commodityValidationSchema = Yup.object({
  algorithmName: Yup.string().required("Algorithm Name is required"),
  terminalName: Yup.string().required("Terminal Name is required"),
  exchangeName: Yup.array()
    .min(1, "At least one exchange must be selected")
    .required("Exchange Name is required"),
  instrumentName: Yup.array()
    .min(1, "At least one instrument must be selected")
    .required("Instrument Name is required"),
  versionNo: Yup.string().required("Version No is required"),
  briefAlgoDescription: Yup.string().required("Brief Algo Description is required"),
  algoDeploymentPath: Yup.string(),
  requestType: Yup.string().required("Request Type is required"),
  inBuiltCheck: Yup.mixed().nullable(),
  criticalParameter: Yup.mixed().nullable(),
  developerTestingCompleted: Yup.string().required("Developer Testing Completed is required"),
  riskTestingCompleted: Yup.string().required("Risk Testing Completed is required"),
  changeType: Yup.string().required("Change Type is required"),
  algoRunsIn: Yup.string().required("Algo runs in is required"),
  complianceChangeCategory: Yup.string().required("Compliance change category is required"),
  complianceCategoryRationale: Yup.string().required("Compliance Category Rationale is required"),
  exchangeApprovalRequired: Yup.string().required("Exchange Approval Required is required"),
  previousExchangeApproval: Yup.string(),
  exchangeAlgoName: Yup.string(),
  exchangeApprovalNumber: Yup.string(),
  businessEntityName: Yup.string().required("Business Entity Name is required"),
  exchangeApprovalDate: Yup.date().nullable(),
});