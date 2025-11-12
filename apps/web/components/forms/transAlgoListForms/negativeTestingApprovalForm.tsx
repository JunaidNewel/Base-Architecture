import { Button } from '@workspace/ui/components/button';
import { useToast } from '@workspace/ui/components/toast';
import { Form, Formik } from 'formik';
import { FormTextField } from "@/components/trans-algo-creation/shared-components/FormTextField";
import { FormSelectField } from "@/components/trans-algo-creation/shared-components/FormSelectField";
import CustomDatePicker from "@workspace/ui/components/CustomDatePicker";
import React from 'react';
import { useRouter } from 'next/navigation';
import { ChevronLeft } from 'lucide-react';

const NegativeTestingApprovalForm = ({ section, rowData }: any) => {
  const router = useRouter()
  const initialValues = {
    negativeTestingResults: rowData?.negative_testing_status || "Pending",
    expiryDate: "",
    approvedBy: "",
    negativeTestingComment: "",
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

  return (
    <div className="w-full">
      <Formik initialValues={initialValues} onSubmit={handleFormSubmit}>
        {({ values, setFieldValue, isSubmitting }) => (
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

              {/* Only Required Fields */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <FormSelectField
                  name="negativeTestingResults"
                  placeholder="Negative Testing Results"
                  value={values.negativeTestingResults}
                  onChange={(val) => setFieldValue("negativeTestingResults", val)}
                  options={[
                    { label: "Pending", value: "Pending" },
                    { label: "Passed", value: "Passed" },
                    { label: "Failed", value: "Failed" },
                  ]}
                />

                <CustomDatePicker
                  label="Expiry Date"
                  name="expiryDate"
                  value={values.expiryDate || ""}
                  onChange={(e) =>
                    setFieldValue("expiryDate", e.target.value)
                  }
                />

                <FormTextField name="approvedBy" label="Approved By" />
              </div>

              <FormTextField
                name="negativeTestingComment"
                label="Negative Testing Comment"
                multiline
                rows={3}
              />
            </section>

            {/* Buttons */}
            <div className="flex items-center justify-end">
              <Button
                variant="outlineBlue"
                type="submit"
                disabled={isSubmitting}
              >
                Revoke
              </Button>
            </div>

          </Form>
        )}
      </Formik>
    </div>
  );
};

export default NegativeTestingApprovalForm;
