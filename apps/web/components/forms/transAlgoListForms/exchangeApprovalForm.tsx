"use client"
import { FormSelectField } from '@/components/trans-algo-creation/shared-components/FormSelectField';
import { FormTextField } from '@/components/trans-algo-creation/shared-components/FormTextField';
import { Button } from '@workspace/ui/components/button';
import { useToast } from '@workspace/ui/components/toast';
import { Form, Formik } from 'formik';
import { ChevronLeft } from 'lucide-react';
import { useRouter } from 'next/navigation';
import React from 'react'

const ExchangeApprovalForm = ({ section , rowData }: any) => {
   const router = useRouter()
  const toast = useToast();
  const { algo_name_version = "" } = rowData || {};
  const algoParts = algo_name_version.match(/^(.*)\s\((.*)\)$/) || [];
  const algoName = algoParts[1] || "";
  const algoVersionNo = algoParts[2] || "";

  const initialValues = {
    serialNo: rowData.sl_no || "",
    algoName,
    algoVersionNo,
    exchangeApprovalRequired: rowData?.exchange_approval_status || "",
    previousExchangeApproval: rowData?.negative_testing_status || "",
    exchangeAlgoName: algo_name_version || "",
    exchangeApprovalNumber: "",
    exchangeApprovalDate: rowData?.algo_update_date || "",
    businessEntityName: "",
    status: rowData?.change_type || "Pending",
  }
  const handleFormSubmit = async (
    values: any,
    { setSubmitting, resetForm }: any
  ) => {


    try {
      toast.success({
        title: "Success",
        description: "Algorithm details saved successfully",
      });
      resetForm();
    } catch (error) {
      toast.error({
        title: "Error",
        description: "Failed to save algorithm details",
      });
    } finally {
      setSubmitting(false);
    }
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
    <div>
      <div className="w-full">
        <Formik
          initialValues={initialValues}
          validationSchema={{}}
          onSubmit={handleFormSubmit}
        >
          {({ values, setFieldValue, isSubmitting, resetForm }) => (
            <Form className="space-y-10">
              <section className="p-4 bg-white border rounded-lg shadow-sm space-y-4">
                 <Button className='rounded-md background-[#6374D4]' variant="outlineIndigo"
                            onClick={() => handleClick()}
                        >
                            <ChevronLeft className='cursor-pointer' />
                        </Button>
                <h6 className="section-title section-banner-primary">
                  Exchange Approval
                </h6>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <FormTextField
                    name="serialNo"
                    label="Serial No."
                    required
                  />
                  <FormTextField
                    name="algoName"
                    label="Algo Name"
                    required
                  />
                  <FormTextField
                    name="algoVersionNo"
                    label="Algo Version No."
                    required
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <FormSelectField
                    name="exchangeApprovalRequired"
                    placeholder="Exchange Approval Required *"
                    value={values.exchangeApprovalRequired}
                    onChange={(val) => setFieldValue("exchangeApprovalRequired", val)}
                    options={[
                      { label: "Yes", value: "Yes" },
                      { label: "No", value: "No" }
                    ]}
                  />

                  <FormTextField
                    name="previousExchangeApproval"
                    label="Previous Exchange Approval"
                  />

                  <FormTextField
                    name="exchangeAlgoName"
                    label="Exchange Algo Name"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <FormTextField
                    name="exchangeApprovalNumber"
                    label="Exchange Approval Number"
                    required
                  />

                  <FormTextField
                    name="exchangeApprovalDate"
                    label="Exchange Approval Date"
                    type="date"
                    required
                  />

                  <FormSelectField
                    name="businessEntityName"
                    placeholder="Business Entity Name *"
                    value={values.businessEntityName}
                    onChange={(val) => setFieldValue("businessEntityName", val)}
                    options={[{ label: "Entity1", value: "Entity1" }, { label: "entity2", value: "entity2" }]}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="flex flex-row items-center">
                    <label className="text-sm font-medium">Status :</label>
                    <span className=" font-semibold text-sm  text-gray-700">
                      {values.status || "Pending"}
                    </span>
                  </div>
                </div>
              </section>


              <div className="flex items-center justify-end gap-2 pt-4">
                <Button
                  variant="outlineIndigo"
                  type="button"
                  className="w-full sm:w-[100px]"
                  onClick={() => resetForm()}
                >
                  Cancel
                </Button>
                <Button
                  variant="outlineBlue"
                  type="submit"
                  className="w-full sm:w-[100px]"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Loading..." : "Submit"}
                </Button>
              </div>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  )
}

export default ExchangeApprovalForm