"use client"
import { CheckboxGroup } from '@/components/trans-algo-creation/shared-components/CheckboxGroup'
import { algoRunsInOptions, businessEntityOptions, changeTypeOptions, complianceCategoryOptions, exchangeOptions, instrumentOptions, requestTypeOptions, yesNoOptions } from '@/components/trans-algo-creation/shared-components/commodityFormConstants'
import { FileUploadField } from '@/components/trans-algo-creation/shared-components/FileUploadField'
import { FormSelectField } from '@/components/trans-algo-creation/shared-components/FormSelectField'
import { FormTextField } from '@/components/trans-algo-creation/shared-components/FormTextField'
import { Button } from '@workspace/ui/components/button'
import CustomDatePicker from '@workspace/ui/components/CustomDatePicker'
import { ChevronLeft } from 'lucide-react'
import { useRouter } from 'next/navigation'
import React from 'react'

const AlgoDetailsAllForms = ({ section, type, values, setFieldValue }: any) => {
    const router = useRouter()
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


    switch (section) {
        case "commodity":
            return (
                <div>
                    <section className="p-4 bg-white border rounded-lg shadow-sm space-y-4">
                        <Button className='rounded-md background-[#6374D4]' variant="outlineIndigo"
                            onClick={() => handleClick()}
                        >
                            <ChevronLeft className='cursor-pointer' />
                        </Button>
                        <h6 className="flex flex-row gap-5 section-title section-banner-primary">
                            {type}
                        </h6>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <FormTextField name="algorithmName" label="Algorithm Name" required />
                            <FormTextField name="terminalName" label="Terminal Name" required />

                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                            <CheckboxGroup
                                label="Exchange Name *"
                                name="exchangeName"
                                options={exchangeOptions}
                                values={values.exchangeName}
                                onChange={(vals) => setFieldValue("exchangeName", vals)}
                            />
                            <CheckboxGroup
                                label="Instrument Name *"
                                name="instrumentName"
                                options={instrumentOptions}
                                values={values.instrumentName}
                                onChange={(vals) => setFieldValue("instrumentName", vals)}
                            />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <FormTextField
                                name="briefAlgoDescription"
                                label="Brief Algo Description"
                                required
                                multiline
                                rows={3}
                            />
                            <FormTextField
                                name="algoUpdateDesc"
                                label="algo update description"
                                required
                                multiline
                                rows={3}
                            />
                            <FormTextField name="versionNo  " label="Version No." required />
                            <FormTextField name="algoDeploymentPath" label="Algo Deployment Path" />



                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-4">
                            {
                                type === "View Algo Details" ?
                                    <>
                                        <label className='text-sm text-grey-800 '>In-built Check : <span className='text-green-800 font-semibold'>View In-built Check</span></label>
                                        <label className='text-sm text-grey-800 '>Critical Parameter : <span className='text-green-800 font-semibold'>View Critical Parameter</span></label>
                                    </>
                                    :
                                    <>
                                        <div className='flex flex-col'>
                                            <FileUploadField
                                                label="In-built Check"
                                                name="inBuiltCheck"
                                                value={values.inBuiltCheck}
                                                onChange={(file) => setFieldValue("inBuiltCheck", file)}
                                                required
                                            />
                                            <span className='font-semibold text-sm text-green-800 cursor-pointer'>View In-built Check</span>
                                        </div>

                                        <div className='flex flex-col'>
                                            <FileUploadField
                                                label="Critical Parameter"
                                                name="criticalParameter"
                                                value={values.criticalParameter}
                                                onChange={(file) => setFieldValue("criticalParameter", file)}
                                                required
                                            />
                                            <span className='font-semibold text-sm text-green-800 cursor-pointer'>View Critical Parameter</span>
                                        </div>
                                    </>
                            }

                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pb-4">
                            <div className='flex flex-col'>
                                <FormSelectField
                                    name="developerTestingCompleted"
                                    placeholder="Developer Testing Completed"
                                    value={values.developerTestingCompleted}
                                    onChange={(val) => setFieldValue("developerTestingCompleted", val)}
                                    options={yesNoOptions}
                                />
                                <span className='font-semibold text-sm text-green-800 cursor-pointer'>View Developer Testing completed</span>
                            </div>
                            <div className='flex flex-col'>
                                <FormSelectField
                                    name="riskTestingCompleted"
                                    placeholder="Risk Testing Completed"
                                    value={values.riskTestingCompleted}
                                    onChange={(val) => setFieldValue("riskTestingCompleted", val)}
                                    options={yesNoOptions}
                                />
                                <span className='font-semibold text-sm text-green-800 cursor-pointer'>View Risk Testing Completed</span>
                            </div>
                            <FormSelectField
                                name="changeType"
                                placeholder="Change Type"
                                value={values.changeType}
                                onChange={(val) => setFieldValue("changeType", val)}
                                options={changeTypeOptions}
                            />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <FormTextField name="createdBy" label="Created By" />
                            <FormSelectField
                                name="algoRunsIn"
                                placeholder="Algo runs in"
                                value={values.algoRunsIn}
                                onChange={(val) => setFieldValue("algoRunsIn", val)}
                                options={algoRunsInOptions}
                            />
                            <FormSelectField
                                name="complianceChangeCategory"
                                placeholder="Compliance change category"
                                value={values.complianceChangeCategory}
                                onChange={(val) => setFieldValue("complianceChangeCategory", val)}
                                options={complianceCategoryOptions}
                            />

                            <FormSelectField
                                name="exchangeApprovalRequired"
                                placeholder="Exchange Approval Required"
                                value={values.exchangeApprovalRequired}
                                onChange={(val) => setFieldValue("exchangeApprovalRequired", val)}
                                options={yesNoOptions}
                            />

                            <FormTextField name="previousExchangeApproval" label="Previous Exchange Approval" />
                            <FormTextField name="exchangeAlgoName" label="Exchange Algo Name" />
                            <FormTextField name="exchangeApprovalNumber" label="Exchange Approval Number" />

                            <FormSelectField
                                name="businessEntityName"
                                placeholder="Business Entity Name"
                                value={values.businessEntityName}
                                onChange={(val) => setFieldValue("businessEntityName", val)}
                                options={businessEntityOptions}
                            />

                            <div className="w-full">
                                <CustomDatePicker
                                    label="Exchange Approval Date"
                                    id="exchangeApprovalDate"
                                    name="exchangeApprovalDate"
                                    className="w-full"
                                    value={values.exchangeApprovalDate || ""}
                                    onChange={(e) => setFieldValue("exchangeApprovalDate", e.target.value)}
                                />

                            </div>
                            <FormTextField
                                name="complianceCategoryRationale"
                                label="Compliance Category Rationale"
                                required
                                multiline
                                rows={3}
                            />
                            {
                                type === "View Algo Details" &&
                                <div className="w-full">
                                    <FormTextField
                                        name="revokeComment"
                                        label="Revoke comment"
                                        required
                                        multiline
                                        rows={3}
                                    />
                                </div>

                            }
                        </div>

                    </section>
                </div>
            )
        case "ie":
            return (
                <div>
                    <section className="p-4 bg-white border rounded-lg shadow-sm space-y-4">
                         <Button className='rounded-md background-[#6374D4]' variant="outlineIndigo"
                            onClick={() => handleClick()}
                        >
                            <ChevronLeft className='cursor-pointer' />
                        </Button>
                        <h6 className="section-title section-banner-primary">
                            {type}
                        </h6>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <FormTextField name="algorithmName" label="Algorithm Name" required />
                            <FormTextField name="terminalName" label="Terminal Name" required />

                        </div>


                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <CheckboxGroup
                                label="Exchange Name *"
                                name="exchangeName"
                                options={exchangeOptions}
                                values={values.exchangeName}
                                onChange={(vals) => setFieldValue("exchangeName", vals)}
                            />
                            <CheckboxGroup
                                label="Instrument Name *"
                                name="instrumentName"
                                options={instrumentOptions}
                                values={values.instrumentName}
                                onChange={(vals) => setFieldValue("instrumentName", vals)}
                            />
                        </div>


                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <FormTextField name="pltVersion" label="PLT Version" required />
                            <FormTextField name="rtVersion" label="RT Version" required />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <FormTextField
                                name="briefAlgoDescription"
                                label="Brief Algo Description"
                                required
                                multiline
                                rows={3}
                            />
                            <FormTextField
                                name="algoUpdateDesc"
                                label="algo update description"
                                required
                                multiline
                                rows={3}
                            />
                            <FormTextField name="algoDeploymentPath" label="Algo Deployment Path" />
                            <FormTextField name="algoDeploymentPath" label="Perforce revision number " />
                            {/* <FormSelectField
                  name="requestType"
                  placeholder="Request Type"
                  value={values.requestType}
                  onChange={(val) => setFieldValue("requestType", val)}
                  options={requestTypeOptions}
                /> */}


                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-4">
                            {/* <label className='text-sm text-grey-800 '>In-built Check : <span className='text-green-800 font-semibold'>View In-built Check</span></label>
                <label className='text-sm text-grey-800 '>Critical Parameter : <span className='text-green-800 font-semibold'>View Critical Parameter</span></label> */}
                            {
                                type === "View Algo Details" ?
                                    <>
                                        <label className='text-sm text-grey-800 '>In-built Check : <span className='text-green-800 font-semibold'>View In-built Check</span></label>
                                        <label className='text-sm text-grey-800 '>Critical Parameter : <span className='text-green-800 font-semibold'>View Critical Parameter</span></label>
                                    </>
                                    :
                                    <>
                                        <div className='flex flex-col'>
                                            <FileUploadField
                                                label="In-built Check"
                                                name="inBuiltCheck"
                                                value={values.inBuiltCheck}
                                                onChange={(file) => setFieldValue("inBuiltCheck", file)}
                                                required
                                            />
                                            <span className='font-semibold text-sm text-green-800 cursor-pointer'>View In-built Check</span>
                                        </div>

                                        <div className='flex flex-col'>
                                            <FileUploadField
                                                label="Critical Parameter"
                                                name="criticalParameter"
                                                value={values.criticalParameter}
                                                onChange={(file) => setFieldValue("criticalParameter", file)}
                                                required
                                            />
                                            <span className='font-semibold text-sm text-green-800 cursor-pointer'>View Critical Parameter</span>
                                        </div>
                                    </>
                            }

                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pb-4">
                            <div className='flex flex-col'>
                                <FormSelectField
                                    name="developerTestingCompleted"
                                    placeholder="Developer Testing Completed"
                                    value={values.developerTestingCompleted}
                                    onChange={(val) => setFieldValue("developerTestingCompleted", val)}
                                    options={yesNoOptions}
                                />
                                <span className='font-semibold text-sm text-green-800 cursor-pointer'>View Developer Testing completed</span>
                            </div>
                            <div className='flex flex-col'>
                                <FormSelectField
                                    name="riskTestingCompleted"
                                    placeholder="Risk Testing Completed"
                                    value={values.riskTestingCompleted}
                                    onChange={(val) => setFieldValue("riskTestingCompleted", val)}
                                    options={yesNoOptions}
                                />
                                <span className='font-semibold text-sm text-green-800 cursor-pointer'>View Risk Testing Completed</span>
                            </div>
                            <FormSelectField
                                name="requestType"
                                placeholder="Request Type"
                                value={values.requestType}
                                onChange={(val) => setFieldValue("requestType", val)}
                                options={requestTypeOptions}
                            />

                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <FormTextField name="createdBy" label="Created By" />
                            <FormSelectField
                                name="algoRunsIn"
                                placeholder="Algo runs in"
                                value={values.algoRunsIn}
                                onChange={(val) => setFieldValue("algoRunsIn", val)}
                                options={algoRunsInOptions}
                            />
                            <FormSelectField
                                name="complianceChangeCategory"
                                placeholder="Compliance change category"
                                value={values.complianceChangeCategory}
                                onChange={(val) => setFieldValue("complianceChangeCategory", val)}
                                options={complianceCategoryOptions}
                            />

                            <FormSelectField
                                name="exchangeApprovalRequired"
                                placeholder="Exchange Approval Required"
                                value={values.exchangeApprovalRequired}
                                onChange={(val) => setFieldValue("exchangeApprovalRequired", val)}
                                options={yesNoOptions}
                            />

                            <FormTextField name="previousExchangeApproval" label="Previous Exchange Approval" />
                            <FormTextField name="exchangeAlgoName" label="Exchange Algo Name" />
                            <FormTextField name="exchangeApprovalNumber" label="Exchange Approval Number" />

                            <FormSelectField
                                name="businessEntityName"
                                placeholder="Business Entity Name"
                                value={values.businessEntityName}
                                onChange={(val) => setFieldValue("businessEntityName", val)}
                                options={businessEntityOptions}
                            />

                            <div className="w-full">
                                <CustomDatePicker
                                    label="Exchange Approval Date"
                                    id="exchangeApprovalDate"
                                    name="exchangeApprovalDate"
                                    className="w-full"
                                    value={values.exchangeApprovalDate || ""}
                                    onChange={(e) => setFieldValue("exchangeApprovalDate", e.target.value)}
                                />
                            </div>
                            <FormSelectField
                                name="changeType"
                                placeholder="Change Type"
                                value={values.changeType}
                                onChange={(val) => setFieldValue("changeType", val)}
                                options={changeTypeOptions}
                            />
                            <FormTextField
                                name="complianceCategoryRationale"
                                label="Compliance Category Rationale"
                                required
                                multiline
                                rows={3}
                            />
                            {
                                type === "View Algo Details" &&
                                <div className="w-full">
                                    <FormTextField
                                        name="revokeComment"
                                        label="Revoke comment"
                                        required
                                        multiline
                                        rows={3}
                                    />
                                </div>

                            }
                        </div>

                    </section>
                </div>
            )
        case 'market':
            return (
                <div>
                    <section className="p-4 bg-white border rounded-lg shadow-sm space-y-4">
                        <h6 className="section-title section-banner-primary">
                            {type}
                        </h6>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <FormTextField name="teamName" label="Team Name" required />
                            <FormTextField name="algorithmName" label="Algorithm Name" required />
                            <FormTextField name="terminalName" label="Terminal Name" required />

                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                            <CheckboxGroup
                                label="Exchange Name *"
                                name="exchangeName"
                                options={exchangeOptions}
                                values={values.exchangeName}
                                onChange={(vals) => setFieldValue("exchangeName", vals)}
                            />
                            <CheckboxGroup
                                label="Instrument Name *"
                                name="instrumentName"
                                options={instrumentOptions}
                                values={values.instrumentName}
                                onChange={(vals) => setFieldValue("instrumentName", vals)}
                            />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <FormTextField
                                name="briefAlgoDescription"
                                label="Brief Algo Description"
                                required
                                multiline
                                rows={3}
                            />
                            {
                                type !== "Update Algo Details" ?
                                    <FormTextField
                                        name="algoUpdateDesc"
                                        label="algo update description"
                                        required
                                        multiline
                                        rows={3}
                                    />
                                    :
                                    <FormTextField
                                        name="complianceCategoryRationale"
                                        label="Compliance Category Rationale"
                                        required
                                        multiline
                                        rows={3}
                                    />
                            }
                        </div>

                        <div className='grid grid-cols-1 md:grid-cols-2 gap-6 pb-2'>
                            <FormTextField
                                name="supportFile"
                                label="Any Support file & RMS library Details"
                                required
                                multiline
                                rows={3}
                            />
                            <FormTextField
                                name="supportFile"
                                label="Terminal Limits"
                                required
                                multiline
                                rows={3}
                            />
                            <FormTextField name="versionNo" label="Algorithm Version" />
                            <FormTextField name="algoDeploymentPath" label="Algo Deployment Path" />
                        </div>

                        <div className='grid grid-cols-1 md:grid-cols-2 gap-6 pb-2'>
                            <FormTextField name="md5Details" label="MD5 Details of Algo files" />
                            <FileUploadField

                                name="pimTemplate"
                                value={values.pimTemplate}
                                onChange={(file) => setFieldValue("pimTemplate  ", file)}

                            />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <FormTextField name="teamName" label="Platform Frontend Version" required />
                            <FormTextField name="algorithmName" label="Platform Backend Version" required />


                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-4">
                            {/* <label className='text-sm text-grey-800 '>In-built Check : <span className='text-green-800 font-semibold'>View In-built Check</span></label>
                <label className='text-sm text-grey-800 '>Critical Parameter : <span className='text-green-800 font-semibold'>View Critical Parameter</span></label> */}
                            {
                                type === "View Algo Details" ?
                                    <>
                                        <label className='text-sm text-grey-800 '>In-built Check : <span className='text-green-800 font-semibold'>View In-built Check</span></label>
                                        <label className='text-sm text-grey-800 '>Critical Parameter : <span className='text-green-800 font-semibold'>View Critical Parameter</span></label>
                                    </>
                                    :
                                    <>
                                        <div className='flex flex-col'>
                                            <FileUploadField
                                                label="In-built Check"
                                                name="inBuiltCheck"
                                                value={values.inBuiltCheck}
                                                onChange={(file) => setFieldValue("inBuiltCheck", file)}
                                                required
                                            />
                                            <span className='font-semibold text-sm text-green-800 cursor-pointer'>View In-built Check</span>
                                        </div>

                                        <div className='flex flex-col'>
                                            <FileUploadField
                                                label="Critical Parameter"
                                                name="criticalParameter"
                                                value={values.criticalParameter}
                                                onChange={(file) => setFieldValue("criticalParameter", file)}
                                                required
                                            />
                                            <span className='font-semibold text-sm text-green-800 cursor-pointer'>View Critical Parameter</span>
                                        </div>
                                    </>
                            }
                        </div>



                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pb-4">
                            <div className='flex flex-col'>
                                <FormSelectField
                                    name="developerTestingCompleted"
                                    placeholder="Developer Testing Completed"
                                    value={values.developerTestingCompleted}
                                    onChange={(val) => setFieldValue("developerTestingCompleted", val)}
                                    options={yesNoOptions}
                                />
                                <span className='font-semibold text-sm text-green-800 cursor-pointer'>View Developer Testing completed</span>
                            </div>
                            <div className='flex flex-col'>
                                <FormSelectField
                                    name="tradetTestingCompleted"
                                    placeholder="Trader Testing Completed"
                                    value={values.tradetTestingCompleted}
                                    onChange={(val) => setFieldValue("tradetTestingCompleted", val)}
                                    options={yesNoOptions}
                                />
                                <span className='font-semibold text-sm text-green-800 cursor-pointer'>View Trader Testing Completed</span>
                            </div>
                            <FormSelectField
                                name="changeType"
                                placeholder="Change Type"
                                value={values.changeType}
                                onChange={(val) => setFieldValue("changeType", val)}
                                options={changeTypeOptions}
                            />
                        </div>

                        <div className='grid grid-cols-1 md:grid-cols-3 gap-6 pb-4'>
                            <label className='text-sm text-grey-800 '>Portfolio File: <span className='text-green-800 font-semibold'>View Portfolio File</span></label>
                            <FormSelectField
                                name="approvedForLiveDeployment"
                                placeholder="Approved for live deployment"
                                value={values.approvedForLiveDeployment}
                                onChange={(val) => setFieldValue("approvedForLiveDeployment", val)}
                                options={yesNoOptions}
                            />
                            <FormSelectField
                                name="complianceApproved"
                                placeholder="Compliance Approved"
                                value={values.complianceApproved}
                                onChange={(val) => setFieldValue("complianceApproved", val)}
                                options={yesNoOptions}
                            />

                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <FormTextField name="createdBy" label="Created By" />
                            <FormTextField name="approvedBy" label="Approved By" />
                            <FormSelectField
                                name="requestType"
                                placeholder="Request Type"
                                value={values.requestType}
                                onChange={(val) => setFieldValue("requestType", val)}
                                options={requestTypeOptions}
                            />
                            <FormSelectField
                                name="algoRunsIn"
                                placeholder="Algo runs in"
                                value={values.algoRunsIn}
                                onChange={(val) => setFieldValue("algoRunsIn", val)}
                                options={algoRunsInOptions}
                            />
                            <FormSelectField
                                name="complianceChangeCategory"
                                placeholder="Compliance change category"
                                value={values.complianceChangeCategory}
                                onChange={(val) => setFieldValue("complianceChangeCategory", val)}
                                options={complianceCategoryOptions}
                            />

                            <FormSelectField
                                name="exchangeApprovalRequired"
                                placeholder="Exchange Approval Required"
                                value={values.exchangeApprovalRequired}
                                onChange={(val) => setFieldValue("exchangeApprovalRequired", val)}
                                options={yesNoOptions}
                            />

                            <FormTextField name="previousExchangeApproval" label="Previous Exchange Approval" />
                            <FormTextField name="exchangeAlgoName" label="Exchange Algo Name" />
                            <FormTextField name="exchangeApprovalNumber" label="Exchange Approval Number" />

                            <FormSelectField
                                name="businessEntityName"
                                placeholder="Business Entity Name"
                                value={values.businessEntityName}
                                onChange={(val) => setFieldValue("businessEntityName", val)}
                                options={businessEntityOptions}
                            />

                            <div className="w-full">
                                <CustomDatePicker
                                    label="Exchange Approval Date"
                                    id="exchangeApprovalDate"
                                    name="exchangeApprovalDate"
                                    className="w-full"
                                    value={values.exchangeApprovalDate || ""}
                                    onChange={(e) => setFieldValue("exchangeApprovalDate", e.target.value)}
                                />

                            </div>

                        </div>

                        <div className='grid grid-cols-2 md:grid-cols-2 gap-6 '>
                            {
                                type === "Update Algo Details" ?
                                    <></>
                                    :
                                    <FormTextField
                                        name="complianceCategoryRationale"
                                        label="Compliance Category Rationale"
                                        required
                                        multiline
                                        rows={3}
                                    />
                            }

                            {
                                type === "View Algo Details" &&

                                <FormTextField
                                    name="revokeComment"
                                    label="Revoke comment"
                                    required
                                    multiline
                                    rows={3}
                                />


                            }
                        </div>

                    </section>
                </div>
            )
        case "rcm":
            return (
                <div>
                    <section className="p-4 bg-white border rounded-lg shadow-sm space-y-4">
                         <Button className='rounded-md background-[#6374D4]' variant="outlineIndigo"
                            onClick={() => handleClick()}
                        >
                            <ChevronLeft className='cursor-pointer' />
                        </Button>
                        <h6 className="section-title section-banner-primary">
                            {type}
                        </h6>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <FormTextField name="algorithmName" label="Algorithm Name" required />
                            <FormTextField name="terminalName" label="Terminal Name" required />
                            <FormTextField name="versionNo  " label="Version No." required />

                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                            <CheckboxGroup
                                label="Exchange Name *"
                                name="exchangeName"
                                options={exchangeOptions}
                                values={values.exchangeName}
                                onChange={(vals) => setFieldValue("exchangeName", vals)}
                            />
                            <CheckboxGroup
                                label="Instrument Name *"
                                name="instrumentName"
                                options={instrumentOptions}
                                values={values.instrumentName}
                                onChange={(vals) => setFieldValue("instrumentName", vals)}
                            />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <FormTextField
                                name="briefAlgoDescription"
                                label="Brief Algo Description"
                                required
                                multiline
                                rows={3}
                            />
                            <FormTextField
                                name="algoUpdateDesc"
                                label="algo update description"
                                required
                                multiline
                                rows={3}
                            />
                            <FormTextField name="algoDeploymentPath" label="Algo Deployment Path" />
                            <FormSelectField
                                name="requestType"
                                placeholder="Request Type"
                                value={values.requestType}
                                onChange={(val) => setFieldValue("requestType", val)}
                                options={requestTypeOptions}
                            />


                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-4">
                            {
                                type === "View Algo Details" ?
                                    <>
                                        <label className='text-sm text-grey-800 '>In-built Check : <span className='text-green-800 font-semibold'>View In-built Check</span></label>
                                        <label className='text-sm text-grey-800 '>Critical Parameter : <span className='text-green-800 font-semibold'>View Critical Parameter</span></label>
                                    </>
                                    :
                                    <>
                                        <div className='flex flex-col'>
                                            <FileUploadField
                                                label="In-built Check"
                                                name="inBuiltCheck"
                                                value={values.inBuiltCheck}
                                                onChange={(file) => setFieldValue("inBuiltCheck", file)}
                                                required
                                            />
                                            <span className='font-semibold text-sm text-green-800 cursor-pointer'>View In-built Check</span>
                                        </div>

                                        <div className='flex flex-col'>
                                            <FileUploadField
                                                label="Critical Parameter"
                                                name="criticalParameter"
                                                value={values.criticalParameter}
                                                onChange={(file) => setFieldValue("criticalParameter", file)}
                                                required
                                            />
                                            <span className='font-semibold text-sm text-green-800 cursor-pointer'>View Critical Parameter</span>
                                        </div>
                                    </>
                            }



                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pb-4">
                            <div className='flex flex-col'>
                                <FormSelectField
                                    name="developerTestingCompleted"
                                    placeholder="Developer Testing Completed"
                                    value={values.developerTestingCompleted}
                                    onChange={(val) => setFieldValue("developerTestingCompleted", val)}
                                    options={yesNoOptions}
                                />
                                <span className='font-semibold text-sm text-green-800 cursor-pointer'>View Developer Testing completed</span>
                            </div>
                            <div className='flex flex-col'>
                                <FormSelectField
                                    name="riskTestingCompleted"
                                    placeholder="Risk Testing Completed"
                                    value={values.riskTestingCompleted}
                                    onChange={(val) => setFieldValue("riskTestingCompleted", val)}
                                    options={yesNoOptions}
                                />
                                <span className='font-semibold text-sm text-green-800 cursor-pointer'>View Risk Testing Completed</span>
                            </div>
                            <FormSelectField
                                name="changeType"
                                placeholder="Change Type"
                                value={values.changeType}
                                onChange={(val) => setFieldValue("changeType", val)}
                                options={changeTypeOptions}
                            />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <FormTextField name="createdBy" label="Created By" />
                            <FormSelectField
                                name="algoRunsIn"
                                placeholder="Algo runs in"
                                value={values.algoRunsIn}
                                onChange={(val) => setFieldValue("algoRunsIn", val)}
                                options={algoRunsInOptions}
                            />
                            <FormSelectField
                                name="complianceChangeCategory"
                                placeholder="Compliance change category"
                                value={values.complianceChangeCategory}
                                onChange={(val) => setFieldValue("complianceChangeCategory", val)}
                                options={complianceCategoryOptions}
                            />

                            <FormSelectField
                                name="exchangeApprovalRequired"
                                placeholder="Exchange Approval Required"
                                value={values.exchangeApprovalRequired}
                                onChange={(val) => setFieldValue("exchangeApprovalRequired", val)}
                                options={yesNoOptions}
                            />

                            <FormTextField name="previousExchangeApproval" label="Previous Exchange Approval" />
                            <FormTextField name="exchangeAlgoName" label="Exchange Algo Name" />
                            <FormTextField name="exchangeApprovalNumber" label="Exchange Approval Number" />

                            <FormSelectField
                                name="businessEntityName"
                                placeholder="Business Entity Name"
                                value={values.businessEntityName}
                                onChange={(val) => setFieldValue("businessEntityName", val)}
                                options={businessEntityOptions}
                            />

                            <div className="w-full">
                                <CustomDatePicker
                                    label="Exchange Approval Date"
                                    id="exchangeApprovalDate"
                                    name="exchangeApprovalDate"
                                    className="w-full"
                                    value={values.exchangeApprovalDate || ""}
                                    onChange={(e) => setFieldValue("exchangeApprovalDate", e.target.value)}
                                />

                            </div>

                            <FormTextField
                                name="complianceCategoryRationale"
                                label="Compliance Category Rationale"
                                required
                                multiline
                                rows={3}
                            />
                            {
                                type === "View Algo Details" &&
                                <div className="w-full">
                                    <FormTextField
                                        name="revokeComment"
                                        label="Revoke comment"
                                        required
                                        multiline
                                        rows={3}
                                    />
                                </div>

                            }
                        </div>

                    </section>
                </div>
            )
        case 'tm':
            return (
                <div>
                    <section className="p-4 bg-white border rounded-lg shadow-sm space-y-4">
                         <Button className='rounded-md background-[#6374D4]' variant="outlineIndigo"
                            onClick={() => handleClick()}
                        >
                            <ChevronLeft className='cursor-pointer' />
                        </Button>
                        <h6 className="section-title section-banner-primary">
                            {type}
                        </h6>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <FormTextField name="algorithmName" label="Algorithm Name" required />
                            <FormTextField name="terminalName" label="Terminal Name" required />
                            <FormTextField name="versionNo  " label="Version No." required />

                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                            <CheckboxGroup
                                label="Exchange Name *"
                                name="exchangeName"
                                options={exchangeOptions}
                                values={values.exchangeName}
                                onChange={(vals) => setFieldValue("exchangeName", vals)}
                            />
                            <CheckboxGroup
                                label="Instrument Name *"
                                name="instrumentName"
                                options={instrumentOptions}
                                values={values.instrumentName}
                                onChange={(vals) => setFieldValue("instrumentName", vals)}
                            />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <FormTextField
                                name="briefAlgoDescription"
                                label="Brief Algo Description"
                                required
                                multiline
                                rows={3}
                            />
                            <FormTextField
                                name="algoUpdateDesc"
                                label="algo update description"
                                required
                                multiline
                                rows={3}
                            />
                            <FormTextField name="algoDeploymentPath" label="Algo Deployment Path" />
                            <FormSelectField
                                name="requestType"
                                placeholder="Request Type"
                                value={values.requestType}
                                onChange={(val) => setFieldValue("requestType", val)}
                                options={requestTypeOptions}
                            />


                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-4">
                            {
                                type === "View Algo Details" ?
                                    <>
                                        <label className='text-sm text-grey-800 '>In-built Check : <span className='text-green-800 font-semibold'>View In-built Check</span></label>
                                        <label className='text-sm text-grey-800 '>Critical Parameter : <span className='text-green-800 font-semibold'>View Critical Parameter</span></label>
                                    </>
                                    :
                                    <>
                                        <div className='flex flex-col'>
                                            <FileUploadField
                                                label="In-built Check"
                                                name="inBuiltCheck"
                                                value={values.inBuiltCheck}
                                                onChange={(file) => setFieldValue("inBuiltCheck", file)}
                                                required
                                            />
                                            <span className='font-semibold text-sm text-green-800 cursor-pointer'>View In-built Check</span>
                                        </div>

                                        <div className='flex flex-col'>
                                            <FileUploadField
                                                label="Critical Parameter"
                                                name="criticalParameter"
                                                value={values.criticalParameter}
                                                onChange={(file) => setFieldValue("criticalParameter", file)}
                                                required
                                            />
                                            <span className='font-semibold text-sm text-green-800 cursor-pointer'>View Critical Parameter</span>
                                        </div>
                                    </>
                            }



                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pb-4">
                            <div className='flex flex-col'>
                                <FormSelectField
                                    name="developerTestingCompleted"
                                    placeholder="Developer Testing Completed"
                                    value={values.developerTestingCompleted}
                                    onChange={(val) => setFieldValue("developerTestingCompleted", val)}
                                    options={yesNoOptions}
                                />
                                <span className='font-semibold text-sm text-green-800 cursor-pointer'>View Developer Testing completed</span>
                            </div>
                            <div className='flex flex-col'>
                                <FormSelectField
                                    name="riskTestingCompleted"
                                    placeholder="Risk Testing Completed"
                                    value={values.riskTestingCompleted}
                                    onChange={(val) => setFieldValue("riskTestingCompleted", val)}
                                    options={yesNoOptions}
                                />
                                <span className='font-semibold text-sm text-green-800 cursor-pointer'>View Risk Testing Completed</span>
                            </div>
                            <FormSelectField
                                name="changeType"
                                placeholder="Change Type"
                                value={values.changeType}
                                onChange={(val) => setFieldValue("changeType", val)}
                                options={changeTypeOptions}
                            />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <FormTextField name="createdBy" label="Created By" />
                            <FormSelectField
                                name="algoRunsIn"
                                placeholder="Algo runs in"
                                value={values.algoRunsIn}
                                onChange={(val) => setFieldValue("algoRunsIn", val)}
                                options={algoRunsInOptions}
                            />
                            <FormSelectField
                                name="complianceChangeCategory"
                                placeholder="Compliance change category"
                                value={values.complianceChangeCategory}
                                onChange={(val) => setFieldValue("complianceChangeCategory", val)}
                                options={complianceCategoryOptions}
                            />

                            <FormSelectField
                                name="exchangeApprovalRequired"
                                placeholder="Exchange Approval Required"
                                value={values.exchangeApprovalRequired}
                                onChange={(val) => setFieldValue("exchangeApprovalRequired", val)}
                                options={yesNoOptions}
                            />

                            <FormTextField name="previousExchangeApproval" label="Previous Exchange Approval" />
                            <FormTextField name="exchangeAlgoName" label="Exchange Algo Name" />
                            <FormTextField name="exchangeApprovalNumber" label="Exchange Approval Number" />

                            <FormSelectField
                                name="businessEntityName"
                                placeholder="Business Entity Name"
                                value={values.businessEntityName}
                                onChange={(val) => setFieldValue("businessEntityName", val)}
                                options={businessEntityOptions}
                            />

                            <div className="w-full">
                                <CustomDatePicker
                                    label="Exchange Approval Date"
                                    id="exchangeApprovalDate"
                                    name="exchangeApprovalDate"
                                    className="w-full"
                                    value={values.exchangeApprovalDate || ""}
                                    onChange={(e) => setFieldValue("exchangeApprovalDate", e.target.value)}
                                />

                            </div>
                            <FormTextField
                                name="complianceCategoryRationale"
                                label="Compliance Category Rationale"
                                required
                                multiline
                                rows={3}
                            />
                            {
                                type === "View Algo Details" &&
                                <div className="w-full">
                                    <FormTextField
                                        name="revokeComment"
                                        label="Revoke comment"
                                        required
                                        multiline
                                        rows={3}
                                    />
                                </div>

                            }
                        </div>

                    </section>
                </div>
            )
        default:
            return (
                <div>No form found</div>
            )
    }
}

export default AlgoDetailsAllForms