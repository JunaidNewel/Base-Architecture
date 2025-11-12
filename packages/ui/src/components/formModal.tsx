"use client";

import React, { useEffect, useState } from "react";
import { OutlinedTextField } from "./outlinedInputField.js";
import { Button } from "./button.js";

interface InputField {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  value?: string | number | undefined;
  onChange?: (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => void;
}

interface ModalButton {
  label: string;
  onClick: () => void;
  variant?: "primary" | "secondary";
}

interface FormModalProps {
  title: string;
  size?: "sm" | "md" | "lg";
  onClose: () => void;
  formData?: any;
  setFormData?: any;
  inputs?: InputField[];
  buttons?: ModalButton[];
  onExtUserListChange?: (list: any[]) => void;
  children?: React.ReactNode;
}

const FormModal: React.FC<FormModalProps> = ({
  title,
  size = "md",
  onClose,
  formData,
  setFormData,
  inputs = [],
  buttons = [],
  onExtUserListChange,
  children,
}) => {
  const [extUserList, setExtUserList] = useState<any[]>([]);

  const externalUsers = [
    { title: "Zaid Siddiqui" },
    { title: "Himanshu" },
  ];

  // Prevent body scroll when modal is mounted
  useEffect(() => {
    // Save current scroll position
    const scrollY = window.scrollY;
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
    
    // Prevent scrolling on body
    document.body.style.position = 'fixed';
    document.body.style.top = `-${scrollY}px`;
    document.body.style.width = '100%';
    document.body.style.overflow = 'hidden';
    // Prevent layout shift by adding padding for scrollbar width
    document.body.style.paddingRight = `${scrollbarWidth}px`;

    // Cleanup function to restore scroll
    return () => {
      const scrollY = document.body.style.top;
      document.body.style.position = '';
      document.body.style.top = '';
      document.body.style.width = '';
      document.body.style.overflow = '';
      document.body.style.paddingRight = '';
      // Restore scroll position
      window.scrollTo(0, parseInt(scrollY || '0') * -1);
    };
  }, []);

  const handleRemoveSelectedEmail = (selectedUser: string) => {
    const filteredUsers = extUserList.filter(
      (user: any) => user.text !== selectedUser
    );
    setExtUserList(filteredUsers);
  };

  useEffect(() => {
    if (onExtUserListChange) onExtUserListChange(extUserList);
  }, [extUserList, onExtUserListChange]);

  const sizeClass =
    size === "sm" ? "max-w-md" : size === "lg" ? "max-w-4xl" : "max-w-2xl";

  return (
    <div
      className="fixed inset-0 flex justify-center items-center p-4"
      style={{
        backgroundColor: "rgba(0, 0, 0, 0.5)",
        backdropFilter: "blur(4px)",
        WebkitBackdropFilter: "blur(4px)",
        zIndex: 9999, // ✅ INCREASED - Higher than navbar
        overflowY: "auto",
        marginTop:"0px"
      }}
      onClick={onClose}
    >
      <div
        className={`bg-white rounded-lg shadow-xl ${sizeClass} w-full max-h-[90vh] overflow-y-auto`}
        style={{
          position: "relative",
          zIndex: 10000, // ✅ INCREASED - Even higher for modal content
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex justify-between items-center p-6 pb-4 border-b border-gray-200 sticky top-0 bg-white z-10">
          <h2 className="text-xl font-semibold text-gray-900">{title}</h2>
          <button
            className="text-gray-400 hover:text-gray-600 transition-colors text-2xl leading-none font-light w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100"
            onClick={onClose}
            aria-label="Close modal"
          >
            ✕
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-4">
          {children ? (
            // Custom JSX (AddQueryModal style)
            children
          ) : (
            // Default Input + External User list form
            <>
              {inputs.map((input, idx) => (
                <div key={idx} className="flex flex-col">
                  {input.type === "file" ? (
                    <input
                      type="file"
                      name={input.name}
                      onChange={input.onChange}
                      className="border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  ) : (
                    <OutlinedTextField
                      required={true}
                      value={input.value ?? ""}
                      onChange={
                        input.onChange as React.ChangeEventHandler<HTMLInputElement>
                      }
                      id={input.name}
                      {...input}
                    />
                  )}
                </div>
              ))}

              {/* External user dropdown suggestion */}
              {formData?.extUser && (
                <div className="absolute z-[10001] mt-1 w-[calc(100%-3rem)] bg-white border border-gray-300 rounded-md shadow-lg max-h-40 overflow-y-auto">
                  {externalUsers
                    .filter((user) =>
                      user.title
                        .toLowerCase()
                        .includes(formData.extUser.toLowerCase())
                    )
                    .map((extUser, index) => (
                      <p
                        key={index}
                        className="px-3 py-2 text-sm text-gray-700 hover:bg-blue-100 cursor-pointer"
                        style={{
                          cursor: extUserList.some(
                            (user: any) => user.text === extUser.title
                          )
                            ? "not-allowed"
                            : "pointer",
                        }}
                        onClick={() => {
                          if (
                            !extUserList.some(
                              (user: any) => user.text === extUser.title
                            )
                          ) {
                            setExtUserList((prev) => [
                              ...prev,
                              { text: extUser.title },
                            ]);
                            setFormData?.((prev: any) => ({
                              ...prev,
                              extUser: "",
                            }));
                          }
                        }}
                      >
                        {extUserList.some(
                          (user: any) => user.text === extUser.title
                        )
                          ? extUser.title + " (Already included)"
                          : extUser.title}
                      </p>
                    ))}
                </div>
              )}

              {/* Selected External Users */}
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
            </>
          )}
        </div>

        {/* Footer Buttons */}
        {buttons.length > 0 && (
          <div className="p-6 pt-4 flex justify-end gap-3 border-t border-gray-200 sticky bottom-0 bg-white">
            {buttons.map((button, idx) => (
              <Button
                key={idx}
                variant={
                  button.label === "Cancel" ? "outlineIndigo" : "outlineBlue"
                }
                type="button"
                className="w-full sm:w-[100px]"
                onClick={button.onClick}
              >
                {button.label}
              </Button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default FormModal;
