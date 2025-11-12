import { Button } from '@workspace/ui/components/button';
import { useToast } from '@workspace/ui/components/toast';
import { Form, Formik } from 'formik';
import { FormTextField } from "@/components/trans-algo-creation/shared-components/FormTextField";
import { FormSelectField } from "@/components/trans-algo-creation/shared-components/FormSelectField";
import CustomDatePicker from "@workspace/ui/components/CustomDatePicker";
import { FileUploadField } from "@/components/trans-algo-creation/shared-components/FileUploadField";
import { yesNoOptions } from "@/components/trans-algo-creation/shared-components/commodityFormConstants";
import React from 'react';
import { useRouter } from 'next/navigation';
import { ChevronLeft } from 'lucide-react';


const NegativeTestingForm = ({ section, rowData }: any) => {
  const { algo_name_version = "" } = rowData || {};
  const algoParts = algo_name_version.match(/^(.*)\s\((.*)\)$/) || [];
  const algoName = algoParts[1] || "";
  const versionNo = algoParts[2] || "";
  const router = useRouter()
  const initialValues = {
    algoName,
    versionNo,

    serverTestAvailabilityFrom: rowData?.negative_testing_request_date || "",
    serverTestAvailabilityTo: rowData?.negative_testing_expected_completion_date || "",

    negativeTestingRequired: rowData?.negative_testing_status === "Completed" ? "Yes" : "No",
    negativeTestingRiskLimits: "",

    negativeTestingDeploymentDone: rowData?.negative_testing_status || "",
    negativeTestingDeploymentDate: rowData?.negative_testing_request_date || "",
    negativeTestingCompleted: rowData?.negative_testing_results_date || "",

    negativeTestingResults: rowData?.negative_testing_status || "Pending",

    approvedBy: rowData?.exchange_approval_status === "Approved" ? "Exchange" : "",
    uploadedFiles: null,
    negativeTestingComment: ""
  };

  const toast = useToast();

  const handleFormSubmit = async (values: any, { setSubmitting, resetForm }: any) => {
    // try {
    //   toast.success({
    //     title: "Success",
    //     description: "Negative Testing details saved successfully",
    //   });
    //   resetForm();
    // } catch (error) {
    //   toast.error({
    //     title: "Error",
    //     description: "Failed to save Negative Testing details",
    //   });
    // } finally {
    //   setSubmitting(false);
    // }
  };

  const routes: Record<string, string> = {
    commodity: "/trans-algo-list/commodity",
    ie: "/trans-algo-list/ie",
    market: "/trans-algo-list/market",
    rcm: "/trans-algo-list/rcm",
    tm: "/trans-algo-list/tm",
  };

  const handleClick = () => {
    const path = routes[section];
    console.log("PATH : ", path)
    if (path) router.push(path);
  };

  if (section === "market") {
    return (
      <div className="w-full">
        <Formik initialValues={initialValues} onSubmit={handleFormSubmit}>
          {({ values, setFieldValue, isSubmitting, resetForm }) => (
            <Form className="space-y-10">

              {/* SECTION CARD */}
              <section className="p-4 bg-white border rounded-lg shadow-sm space-y-4">
                <Button type='button' className='rounded-md background-[#6374D4]' variant="outlineIndigo"
                  onClick={() => handleClick()}
                >
                  <ChevronLeft className='cursor-pointer' />
                </Button>
                <h6 className="section-title section-banner-primary">
                  Algo Negative Testing
                </h6>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <FormTextField name="algoName" label="Algo Name" required />
                  <FormSelectField
                    name="negativeTestingRequired"
                    placeholder="Negative Testing Required"
                    value={values.negativeTestingRequired}
                    onChange={(val) => setFieldValue("negativeTestingRequired", val)}
                    options={yesNoOptions}
                  />
                  <FormSelectField
                    name="negativeTestingDeploymentDone"
                    placeholder="Negative Testing Deployment Done"
                    value={values.negativeTestingDeploymentDone}
                    onChange={(val) =>
                      setFieldValue("negativeTestingDeploymentDone", val)
                    }
                    options={yesNoOptions}
                  />
                </div>


                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                  <CustomDatePicker
                    label="Negative Testing Deployment Date"
                    name="negativeTestingDeploymentDate"
                    value={values.negativeTestingDeploymentDate || ""}
                    onChange={(e) =>
                      setFieldValue("negativeTestingDeploymentDate", e.target.value)
                    }
                  />

                  <FormSelectField
                    name="negativeTestingCompleted"
                    placeholder="Negative Testing Completed"
                    value={values.negativeTestingCompleted}
                    onChange={(val) =>
                      setFieldValue("negativeTestingCompleted", val)
                    }
                    options={yesNoOptions}
                  />

                  <FormSelectField
                    name="negativeTestingResults"
                    placeholder="Negative Testing Results"
                    value={values.negativeTestingResults}
                    onChange={(val) =>
                      setFieldValue("negativeTestingResults", val)
                    }
                    options={[
                      { label: "Pending", value: "Pending" },
                      { label: "Passed", value: "Passed" },
                      { label: "Failed", value: "Failed" },
                    ]}
                  />

                  <FormTextField name="approvedBy" label="Approved By" />

                  <label className='text-sm font-semibold'>Uploaded Files : <span className=''>None</span>  </label>

                </div>
                <div className='grid grid-cols-2 md:grid-cols-2 gap-6'>
                  <FormTextField
                    name="negativeTestingComment"
                    label="Negative Testing comment"
                    multiline
                    rows={3}
                  />

                  <FormTextField
                    name="negativeTestingRiskLimits"
                    label="Negative Testing Risk Limits"
                    multiline
                    rows={3}
                  />
                </div>
              </section>

              <div className="flex items-center justify-end gap-2 pt-4">
                <Button variant="outlineIndigo" type="button" onClick={() => resetForm()} className="w-full sm:w-[100px]">
                  Cancel
                </Button>
                <Button variant="outlineBlue" type="submit" disabled={isSubmitting} className="w-full sm:w-[100px]">
                  {isSubmitting ? "Loading..." : "Submit"}
                </Button>
              </div>

            </Form>
          )}
        </Formik>
      </div>
    );
  }

  return (
    <div className="w-full">
      <Formik initialValues={initialValues} onSubmit={handleFormSubmit}>
        {({ values, setFieldValue, isSubmitting, resetForm }) => (
          <Form className="space-y-10">

            {/* SECTION CARD */}
            <section className="p-4 bg-white border rounded-lg shadow-sm space-y-4">
               <Button className='rounded-md background-[#6374D4]' variant="outlineIndigo"
                  onClick={() => handleClick()}
                >
                  <ChevronLeft className='cursor-pointer' />
                </Button>
              <h6 className="section-title section-banner-primary">
                Algo Negative Testing
              </h6>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <FormTextField name="algoName" label="Algo Name" required />
                {
                  section === "ie" ?
                    <>
                      <FormTextField name="pltVersionNo" label="PLT Version No." required />
                      <FormTextField name="rtVersionNo" label="RT Version No." required />
                    </>
                    :
                    <FormTextField name="versionNo" label="Version No." required />
                }

                {
                  section !== 'market' &&
                  <>
                    <CustomDatePicker
                      label="Server and Test Market Availability From"
                      name="serverTestAvailabilityFrom"
                      value={values.serverTestAvailabilityFrom || ""}
                      onChange={(e) =>
                        setFieldValue("serverTestAvailabilityFrom", e.target.value)
                      }
                    />

                    <CustomDatePicker
                      label="To"
                      name="serverTestAvailabilityTo"
                      value={values.serverTestAvailabilityTo || ""}
                      onChange={(e) =>
                        setFieldValue("serverTestAvailabilityTo", e.target.value)
                      }
                    />
                  </>
                }

                <FormSelectField
                  name="negativeTestingRequired"
                  placeholder="Negative Testing Required"
                  value={values.negativeTestingRequired}
                  onChange={(val) => setFieldValue("negativeTestingRequired", val)}
                  options={yesNoOptions}
                />


              </div>


              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <FormSelectField
                  name="negativeTestingDeploymentDone"
                  placeholder="Negative Testing Deployment Done"
                  value={values.negativeTestingDeploymentDone}
                  onChange={(val) =>
                    setFieldValue("negativeTestingDeploymentDone", val)
                  }
                  options={yesNoOptions}
                />
                <CustomDatePicker
                  label="Negative Testing Deployment Date"
                  name="negativeTestingDeploymentDate"
                  value={values.negativeTestingDeploymentDate || ""}
                  onChange={(e) =>
                    setFieldValue("negativeTestingDeploymentDate", e.target.value)
                  }
                />

                <FormSelectField
                  name="negativeTestingCompleted"
                  placeholder="Negative Testing Completed"
                  value={values.negativeTestingCompleted}
                  onChange={(val) =>
                    setFieldValue("negativeTestingCompleted", val)
                  }
                  options={yesNoOptions}
                />

                <FormSelectField
                  name="negativeTestingResults"
                  placeholder="Negative Testing Results"
                  value={values.negativeTestingResults}
                  onChange={(val) =>
                    setFieldValue("negativeTestingResults", val)
                  }
                  options={[
                    { label: "Pending", value: "Pending" },
                    { label: "Passed", value: "Passed" },
                    { label: "Failed", value: "Failed" },
                  ]}
                />

                <FormTextField name="approvedBy" label="Approved By" />
                {
                  section === "market" &&
                  <FormTextField
                    name="negativeTestingComment"
                    label="Negative Testing comment"
                    multiline
                    rows={3}
                  />

                }

                <label className='text-sm font-semibold'>Uploaded Files : <span className=''>None</span>  </label>
                <FormTextField
                  name="negativeTestingRiskLimits"
                  label="Negative Testing Risk Limits"
                  multiline
                  rows={3}
                />
                {/* <FileUploadField
                  name="uploadedFiles"
                  value={values.uploadedFiles}
                  onChange={(file) => setFieldValue("uploadedFiles", file)}
                /> */}
              </div>

            </section>

            <div className="flex items-center justify-end gap-2 pt-4">
              <Button variant="outlineIndigo" type="button" onClick={() => resetForm()} className="w-full sm:w-[100px]">
                Cancel
              </Button>
              <Button variant="outlineBlue" type="submit" disabled={isSubmitting} className="w-full sm:w-[100px]">
                {isSubmitting ? "Loading..." : "Submit"}
              </Button>
            </div>

          </Form>
        )}
      </Formik>
    </div>
  );
};

export default NegativeTestingForm;
