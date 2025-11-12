import { Button } from '@workspace/ui/components/button';
import { useToast } from '@workspace/ui/components/toast';
import { Form, Formik } from 'formik';
import { CheckboxGroup } from '@/components/trans-algo-creation/shared-components/CheckboxGroup';
import { algoRunsInOptions, businessEntityOptions, changeTypeOptions, complianceCategoryOptions, exchangeOptions, instrumentOptions, requestTypeOptions, yesNoOptions } from '@/components/trans-algo-creation/shared-components/commodityFormConstants';
import { FileUploadField } from '@/components/trans-algo-creation/shared-components/FileUploadField';
import { FormSelectField } from '@/components/trans-algo-creation/shared-components/FormSelectField';
import { FormTextField } from '@/components/trans-algo-creation/shared-components/FormTextField';
import CustomDatePicker from '@workspace/ui/components/CustomDatePicker';
import React from 'react'
import AlgoDetailsAllForms from './algoDetailsAllForms';


const AlgoDetailsForm = ({ section, title, rowData }: { section: string, title: string, rowData: any }) => {
  const { algo_name_version = "" } = rowData || {};
  const algoParts = algo_name_version.match(/^(.*)\s\((.*)\)$/) || [];
  const algorithmName = algoParts[1] || "";
  const versionNo = algoParts[2] || "";

  const initialValues = {
    algorithmName,
    terminalName: "",
    versionNo,

    exchangeName: [],
    instrumentName: [],

    briefAlgoDescription: rowData?.change_request || "",
    complianceCategoryRationale: "",
    algoDeploymentPath: "",
    requestType: "",

    inBuiltCheck: null,
    criticalParameter: null,

    developerTestingCompleted: rowData?.negative_testing_status || "",
    riskTestingCompleted: "",
    changeType: rowData?.change_type || "",

    algoRunsIn: "",
    complianceChangeCategory: "",
    exchangeApprovalRequired: rowData?.exchange_approval_status || "",
    previousExchangeApproval: rowData?.negative_testing_status || "",
    exchangeAlgoName: algo_name_version || "",
    exchangeApprovalNumber: "",
    businessEntityName: "",
    exchangeApprovalDate: rowData?.algo_update_date || "",
    pltVersion: "",
    rtVersion: "",
    perforceRevisionNo: "",
    teamName: "",
    supportFile: "",
    md5Details: "",
    pimTemplate: "",
    terminalLimits:"",
    tradetTestingCompleted:"",
    approvedForLiveDeployment:"",
    complianceApproved:"",
    approvedBy:"",
  };



  const toast = useToast();

  const handleFormSubmit = async (values: any, { setSubmitting }: { setSubmitting: any }) => {
    try {
        toast.success({
            title: "Success",
            description: "Algo details saved successfully",
      });
    } catch (error) {
        toast.error({
        title: "Error",
        description: "Failed to save algo details",
      });
    } finally {
        setSubmitting(false);
      }
    };

   
 
  
  return (
    <div className="w-full">
      <Formik
        initialValues={initialValues}
        validationSchema={{}}
        onSubmit={handleFormSubmit}
      >
        {({ values, setFieldValue, isSubmitting, resetForm }) => (
          <Form className="space-y-10">

             <AlgoDetailsAllForms
               section={section}
                 type = {title}
                values={values}
                setFieldValue={setFieldValue}
             />
             

            {/* ACTION BUTTONS */}
            <div className="flex items-center justify-end gap-2 pt-4">
              <Button variant="outlineIndigo" type="button" onClick={() => resetForm()} className="w-full sm:w-[100px]">
                Cancel
              </Button>
              <Button variant="outlineBlue" type='submit'  disabled={isSubmitting} className="w-full sm:w-[100px]">
                {isSubmitting ? "Loading..." : "Submit"}
                
              </Button>
            </div>

          </Form>
        )}
      </Formik>
    </div>
  );
};

export default AlgoDetailsForm;
  