import React, { useMemo } from 'react';
import { FieldArray, useFormikContext } from 'formik';
import { Trash, Plus } from 'lucide-react';
import FormikOutlinedField from './FormikOutlinedField';

type FieldConfig = {
    name: string;         // relative to `arrayName[index]`
    label: string;
    required?: boolean;
    upperCase?: boolean;
    className?: string;
};

type EntityArrayProps = {
    arrayName: string;             // e.g., "clients"
    title: string;                  // e.g., "Client"
    colorClass?: string;            // accent class for title suffix
    minItems?: number;              // default 1
    gridClassName?: string;         // override layout grid
    initialItem: Record<string, any>;
    fields: FieldConfig[];
    showDotsFor?: string[];         // field names to show status dots
    isComplete?: (item: Record<string, any>) => boolean; // gating add button
    addBtnClass?: string;           // e.g., add-btn-blue
};

export const EntityArray: React.FC<EntityArrayProps> = ({
    arrayName,
    title,
    colorClass = '',
    minItems = 1,
    gridClassName = 'grid-1-3',
    initialItem,
    fields,
    showDotsFor = [],
    isComplete = (item) => Object.values(item).some((v) => String(v ?? '').trim() !== ''),
    addBtnClass = 'add-btn-default',
}) => {
    const { values } = useFormikContext<any>();
    const list: any[] = values?.[arrayName] ?? [];
    const items = useMemo(() => (list.length > 0 ? list : [initialItem]), [list, initialItem]);

    return (
        <FieldArray name={arrayName}>
            {({ push, remove }) => (
                <div className="space-y-6">
                    {items.map((item, index) => {
                        const isRealArray = list.length > 0;
                        const isLast = (isRealArray ? list : items).length - 1 === index;
                        const filled = isComplete(item);

                        return (
                            <div key={index} className="relative">
                                <div className="entity-card">
                                    <div className="entity-header">
                                        <h4 className="entity-title">
                                            {title} {index + 1}
                                            {fields.map((field, i) => (
                                                item?.[field.name] ? (
                                                    <span key={i} className={`${colorClass} ml-2`}>- {item[field.name]}</span>
                                                ) : null
                                            ))}
                                        </h4>

                                        <div className="flex items-center space-x-2">
                                            {showDotsFor.length ? (
                                                <div className="flex space-x-1">
                                                    {showDotsFor.map((fname, i) => {
                                                        const val = (item?.[fname] ?? '').toString().trim();
                                                        return <div key={i} className={`dot ${val ? 'dot-on' : 'dot-off'}`} />;
                                                    })}
                                                </div>
                                            ) : null}

                                            {(list.length > minItems) ? (
                                                <button
                                                    type="button"
                                                    onClick={() => remove(index)}
                                                    className="icon-btn-remove"
                                                    aria-label={`Remove ${title}`}
                                                >
                                                    <Trash className="w-4 h-4" />
                                                </button>
                                            ) : null}
                                        </div>
                                    </div>

                                    <div className={gridClassName}>
                                        {fields.map((f) => (
                                            <FormikOutlinedField
                                                key={f.name}
                                                name={`${arrayName}[${index}].${f.name}`}
                                                label={f.label}
                                                required={f.required}
                                                className={f.className}
                                                transform={f.upperCase ? (v) => v.toUpperCase() : undefined}
                                            />
                                        ))}
                                    </div>
                                </div>

                                {isLast ? (
                                    <div className="mt-4 flex flex-col items-center">
                                        <button
                                            type="button"
                                            onClick={() => push({ ...initialItem })}
                                            disabled={!filled}
                                            className={`add-btn ${filled ? addBtnClass : 'add-btn-disabled'}`}
                                        >
                                            <Plus className="w-4 h-4" />
                                        </button>
                                        {!filled ? (
                                            <div className="helper-note">
                                                Complete current {title.toLowerCase()} details to add more
                                            </div>
                                        ) : null}
                                    </div>
                                ) : null}
                            </div>
                        );
                    })}
                </div>
            )}
        </FieldArray>
    );
};
export default EntityArray;
