'use client';
import React, { useRef, useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { closeQueryClearance, submitConflictClearance } from "@/services/ConflictClearanceService";
import { uploadFile } from "@/services/rofr-clearance-service";
import { Button } from "@workspace/ui/components/button";
import { OutlinedTextField } from "@workspace/ui/components/outlinedInputField";
import { Input } from "@workspace/ui/components/input";
import { useToast } from "@workspace/ui/components/toast";

interface QueryData {
    ID: number;
    queryId?: string;
    queryTitle?: string;
    queryDescription?: string;
    attachment?: string;
}

interface QueryModalProps {
    queryData: QueryData;
    onClose: () => void;
    buttons?: any[];
    caseId?: string | null;
}

const queryValidationSchema = Yup.object().shape({
    queryResp: Yup.string()
        .required("Query response is required")
        .min(10, "Response must be at least 10 characters"),
    file: Yup.mixed().required("File attachment is required"),
    externalUser: Yup.string()
});

const QueryModal: React.FC<QueryModalProps> = ({ queryData, onClose, buttons, caseId }) => {
    const fileInputRef = useRef<HTMLInputElement | null>(null);
    const toast = useToast();
    const [extUserList, setExtUserList] = useState<any[]>([]);
    const [fileResponse, setFileResponse] = useState<any[]>([]);
    const [searchQuery, setSearchQuery] = useState("");

    const externalUsers = [
        { title: "Zaid Siddiqui", email: "zaid@example.com" },
        { title: "Himanshu", email: "himanshu@example.com" },
    ];

    const initialValues = {
        queryResp: "",
        file: null as File | null,
        externalUser: ""
    }; 

    const handleFileChange = async (
        e: React.ChangeEvent<HTMLInputElement>,
        setFieldValue: any
    ) => {
        const file = e.target.files?.[0];

        if (file) {
            const allowedTypes = [
                "application/pdf",
                "application/msword",
                "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
            ];

            if (!allowedTypes.includes(file.type)) {
                toast?.error({
                    title: "Invalid file",
                    description: "Only PDF or DOC/DOCX files allowed",
                });
                if (fileInputRef.current) fileInputRef.current.value = "";
                setFieldValue("file", null);
                return;
            }

            const formDatas = new FormData();
            formDatas.append("file", file);
            setFieldValue("file", file);

            try {
                const data: any = await uploadFile(caseId ?? null, formDatas);
                setFileResponse((prev: any) => [...prev, data]);
                toast?.success({
                    title: "File uploaded successfully",
                    description: file.name,
                });
            } catch (error) {
                toast?.error({ title: "Failed to upload file" });
            }
        }
    };

    const handleUserSelection = (user: any, setFieldValue: any) => {
        if (extUserList.some((u: any) => u.email === user.email)) {
            return;
        }
        setExtUserList((prev: any) => [...prev, { text: user.email }]);
        setSearchQuery("");
        setFieldValue("externalUser", "");
        toast?.success({ title: "User Added", description: `${user.title} added` });
    };

    const handleRemoveSelectedEmail = (selectedUser: any) => {
        const filteredUsers = extUserList.filter((user: any) => user.text !== selectedUser);
        setExtUserList(filteredUsers);
    };

    const handleSubmit = async (values: any, { setSubmitting }: any) => {
        if (extUserList.length === 0) {
            toast?.error({ title: "Please add at least one external user" });
            setSubmitting(false);
            return;
        }

        if (fileResponse.length === 0) {
            toast?.error({ title: "Please upload a file" });
            setSubmitting(false);
            return;
        }

        const payload = {
            id: Number(caseId),
            responseFileList: fileResponse,
            emails: extUserList,
            response: values.queryResp
        };

        try {
            const data = await submitConflictClearance(payload);
            if (data.isSuccess) {
                toast?.success({ title: "Query submitted successfully" });
                onClose();
            }
        } catch (error) {
            toast?.error({ title: "Failed to submit query" });
        } finally {
            setSubmitting(false);
        }
    };

    const handleCloseQueryClearance = async (queryId: number) => {
        try {
            const data = await closeQueryClearance(queryId);
            if (data.isSuccess) {
                toast?.success({ title: "Query closed successfully" });
                onClose();
            }
        } catch (error) {
            toast?.error({ title: "Failed to close query" });
        }
    };

    return (
        <div className="fixed inset-0 flex items-center justify-center bg-black/40 z-50"
        style={{marginTop:"0px"}}
        >
            <div className="bg-white w-[900px] max-h-[90vh] overflow-y-auto rounded-lg shadow-lg">
                {/* Header */}
                <div className="sticky top-0 bg-white z-10 p-6 border-b">
                    <div className="flex justify-between items-center">
                        <h2 className="text-lg font-semibold text-gray-800">Query Details</h2>
                        <button
                            onClick={onClose}
                            className="text-gray-500 hover:text-gray-700 text-xl font-bold"
                        >
                            ✕
                        </button>
                    </div>
                </div>

                <div className="p-6 space-y-6">
                    {/* Query Information Section */}
                    {/* <section className="p-4 bg-white border rounded-lg shadow-sm space-y-4"> */}

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 px-4">
                        <div>
                            <p className="text-sm text-gray-600">
                                <span className="font-semibold text-gray-800">Query ID:</span>{" "}
                                {queryData.queryId || "-"}
                            </p>
                            <p className="text-sm text-gray-600 mt-2">
                                <span className="font-semibold text-gray-800">Query Title:</span>{" "}
                                {queryData.queryTitle || "-"}
                            </p>
                        </div>
                        <div>
                            <p className="text-sm text-gray-600">
                                <span className="font-semibold text-gray-800">Query Description:</span>{" "}
                                {queryData.queryDescription || "-"}
                            </p>
                            <p className="text-sm text-gray-600 mt-2">
                                <span className="font-semibold text-gray-800">Attachment:</span>{" "}
                                {queryData.attachment ? (
                                    <a
                                        href={queryData.attachment}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="text-blue-600 underline hover:text-blue-800"
                                    >
                                        View File
                                    </a>
                                ) : (
                                    "No attachment"
                                )}
                            </p>
                        </div>
                    </div>

                    {/* </section> */}

                    {/* Form Section */}
                    <Formik
                        initialValues={initialValues}
                        validationSchema={queryValidationSchema}
                        onSubmit={handleSubmit}
                    >
                        {({ values, setFieldValue, isSubmitting, resetForm }) => (
                            <Form className="space-y-6">
                                {/* Query Response Section */}
                                {/* <section className="p-4 bg-white border rounded-lg shadow-sm space-y-4"> */}

                                <div className="px-4 space-y-4">
                                    <div>
                                        <Field name="queryResp">
                                            {({ field }: any) => (
                                                <OutlinedTextField
                                                    label="Query Response"
                                                    value={field.value}
                                                    onChange={(e) => setFieldValue("queryResp", e.target.value)}
                                                    id="queryResp"
                                                    multiline
                                                    required
                                                    rows={3}
                                                />
                                            )}
                                        </Field>
                                        <ErrorMessage
                                            name="queryResp"
                                            component="div"
                                            className="text-red-500 text-sm mt-1"
                                        />
                                    </div>
                                </div>
                                {/* </section> */}

                                {/* File Upload Section */}
                                {/* <section className="p-4 bg-white border rounded-lg shadow-sm space-y-4"> */}
                                {/* <div className="flex items-center gap-2 px-4 py-3 rounded-md border-l-4 border-[#6366f1] bg-[#f0f1ff]">
                                        <h6 className="text-base font-semibold text-gray-800 tracking-wide">
                                            Attachment
                                        </h6>
                                        <span className="text-red-500 text-sm">*</span>
                                        
                                    </div> */}

                                <div className="px-4">
                                    <Input
                                        ref={fileInputRef}
                                        type="file"
                                        accept=".pdf,.doc,.docx"
                                        onChange={(e) => handleFileChange(e, setFieldValue)}
                                        className="file:cursor-pointer"
                                    />
                                    {values?.file && (
                                        <span className="text-sm text-gray-700 font-medium mt-2 block">
                                            Selected: {values?.file?.name}
                                        </span>
                                    )}
                                    <ErrorMessage
                                        name="file"
                                        component="div"
                                        className="text-red-500 text-sm mt-1"
                                    />
                                </div>
                                {/* </section> */}

                                {/* External Users Section */}
                                {/* <section className="p-4 bg-white border rounded-lg shadow-sm space-y-4"> */}

                                <div className="px-4 relative">
                                    <OutlinedTextField
                                        label="Search User"
                                        value={searchQuery}
                                        onChange={(e) => {
                                            const val = e.target.value;
                                            setSearchQuery(val);
                                            setFieldValue("externalUser", val);
                                        }}
                                        id="externalUser"
                                        autoComplete="off"
                                    />

                                    {/* Search Results Dropdown */}
                                    {searchQuery && (
                                        <div className="absolute z-10 mt-1 w-full bg-white border border-gray-300 rounded-md shadow-lg max-h-40 overflow-y-auto">
                                            {externalUsers
                                                .filter((user) =>
                                                    user.title.toLowerCase().includes(searchQuery.toLowerCase())
                                                )
                                                .map((extUser, index) => {
                                                    const isAlreadySelected = extUserList.some(
                                                        (u: any) => u.email === extUser.email
                                                    );
                                                    return (
                                                        <div
                                                            key={index}
                                                            className={`px-3 py-2 text-sm text-gray-700 hover:bg-blue-50 cursor-pointer flex items-center justify-between ${isAlreadySelected
                                                                    ? "opacity-50 cursor-not-allowed"
                                                                    : ""
                                                                }`}
                                                            onClick={() =>
                                                                !isAlreadySelected &&
                                                                handleUserSelection(extUser, setFieldValue)
                                                            }
                                                        >
                                                            <span>
                                                                {extUser.title}
                                                                {isAlreadySelected && (
                                                                    <span className="text-xs text-blue-600">
                                                                        {" "}
                                                                        (Already selected)
                                                                    </span>
                                                                )}
                                                            </span>
                                                            {isAlreadySelected && (
                                                                <div className="text-blue-600">
                                                                    <svg
                                                                        className="w-4 h-4"
                                                                        fill="currentColor"
                                                                        viewBox="0 0 20 20"
                                                                    >
                                                                        <path
                                                                            fillRule="evenodd"
                                                                            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                                                                            clipRule="evenodd"
                                                                        />
                                                                    </svg>
                                                                </div>
                                                            )}
                                                        </div>
                                                    );
                                                })}
                                        </div>
                                    )}

                                    {/* Selected Users Display */}
                                    {extUserList.length > 0 && (
                                        <div className="mt-3">
                                            <div className="flex flex-wrap gap-2">
                                                {extUserList.map((user: any, index: number) => (
                                                    <div
                                                        key={index}
                                                        className="flex items-center bg-[#dbeafe] text-blue-800 rounded-full px-3 py-1 text-sm"
                                                    >
                                                        <span className="truncate text-[12px] max-w-[150px]">
                                                            {user.text}
                                                        </span>
                                                        <button
                                                            type="button"
                                                            onClick={() => handleRemoveSelectedEmail(user.text)}
                                                            className="ml-2 text-blue-500 hover:text-blue-700 focus:outline-none"
                                                            aria-label={`Remove ${user.text}`}
                                                        >
                                                            <svg
                                                                className="w-3 h-3"
                                                                fill="none"
                                                                stroke="currentColor"
                                                                viewBox="0 0 24 24"
                                                            >
                                                                <path
                                                                    strokeLinecap="round"
                                                                    strokeLinejoin="round"
                                                                    strokeWidth={2}
                                                                    d="M6 18L18 6M6 6l12 12"
                                                                />
                                                            </svg>
                                                        </button>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                </div>
                                {/* </section> */}

                                {/* Action Buttons */}
                                <div className="flex items-center justify-end gap-3 pt-4 px-4">
                                    {buttons &&
                                        buttons.map((btn, index) => (
                                            <Button
                                                key={index}
                                                variant={
                                                    btn.title === "Close Query"
                                                        ? "outlineIndigo"
                                                        : "outlineBlue"
                                                }
                                                type={btn.title === "Submit Query" ? "submit" : "button"}
                                                className="w-full sm:w-[120px]"
                                                onClick={() =>
                                                    btn.title === "Close Query" &&
                                                    handleCloseQueryClearance(queryData.ID)
                                                }
                                                disabled={isSubmitting}
                                            >
                                                {btn.title === "Submit Query" && isSubmitting
                                                    ? "Submitting..."
                                                    : btn.title}
                                            </Button>
                                        ))}
                                </div>
                            </Form>
                        )}
                    </Formik>
                </div>
            </div>
        </div>
    );
};

export default QueryModal;
