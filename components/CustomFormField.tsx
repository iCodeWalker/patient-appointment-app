"use client";

import { E164Number } from "libphonenumber-js/core";
import { Control, Controller } from "react-hook-form";
import { Field, FieldError, FieldLabel } from "./ui/field";
import { Input } from "./ui/input";
import Image from "next/image";
import "react-phone-number-input/style.css";
import PhoneInput from "react-phone-number-input";
import "react-datepicker/dist/react-datepicker.css";
import DatePicker from "react-datepicker";
import { Suspense, useRef } from "react";
import { Select, SelectContent, SelectTrigger, SelectValue } from "./ui/select";
import { Textarea } from "./ui/textarea";
import { Checkbox } from "./ui/checkbox";

export enum FormFieldType {
  INPUT = "input",
  TEXTAREA = "textarea",
  PHONE_INPUT = "phoneInput",
  CHECKBOX = "checkbox",
  DATE_PICKER = "datePicker",
  SELECT = "select",
  SKELETON = "skeleton",
}

interface CustomProps {
  control: Control<any>;
  fieldType?: FormFieldType;
  name: string;
  label?: string;
  placeholder?: string;
  iconSrc?: string;
  iconAlt?: string;
  disabled?: boolean;
  dateFormat?: string;
  showTimeSelect?: boolean;
  children?: React.ReactNode;
  renderSkeleton?: (field: any) => React.ReactNode;
}

const DatePickerField = ({
  field,
  props,
}: {
  field: any;
  props: CustomProps;
}) => {
  const datePickerRef = useRef<DatePicker>(null);
  const { placeholder, dateFormat, showTimeSelect, disabled } = props;

  return (
    <div className="flex rounded-md border border-dark-500 bg-dark-400">
      <button
        type="button"
        disabled={disabled}
        aria-label="Toggle calendar"
        onClick={() => datePickerRef.current?.toggleCalendar()}
        className="react-datepicker-ignore-onclickoutside ml-2 flex shrink-0 cursor-pointer items-center justify-center bg-transparent p-0 disabled:cursor-not-allowed disabled:opacity-50"
      >
        <Image
          src="/assets/icons/calendar.svg"
          height={24}
          width={24}
          alt="calendar"
          className="pointer-events-none"
        />
      </button>
      <Suspense fallback={<div>Loading calendar...</div>}>
        <DatePicker
          ref={datePickerRef}
          id={field.name}
          selected={field.value}
          onChange={(date: Date | null) => field.onChange(date)}
          dateFormat={dateFormat ?? "dd/MM/yyyy"}
          showTimeSelect={showTimeSelect ?? false}
          timeInputLabel="Time:"
          placeholderText={placeholder}
          disabled={disabled}
          wrapperClassName="date-picker"
        />
      </Suspense>
    </div>
  );
};

const RenderInput = ({ field, props }: { field: any; props: CustomProps }) => {
  const { fieldType, placeholder, iconSrc, iconAlt, renderSkeleton } = props;

  switch (fieldType) {
    case FormFieldType.INPUT:
      return (
        <div className="flex rounded-md border border-dark-500 bg-dark-400">
          {iconSrc && (
            <Image
              src={iconSrc}
              alt={iconAlt || "Icon"}
              width={24}
              height={24}
              className="ml-2"
            />
          )}
          <Input
            {...field}
            type={props.fieldType}
            placeholder={placeholder}
            autoComplete="off"
            className="shad-input border-0"
          />
        </div>
      );

    case FormFieldType.TEXTAREA:
      return (
        <Textarea
          placeholder={placeholder}
          {...field}
          className="shad-textArea"
          disabled={props.disabled}
        />
      );

    case FormFieldType.PHONE_INPUT:
      return (
        <PhoneInput
          placeholder="Enter phone number"
          defaultCountry="IN"
          international
          withCountryCallingCode
          value={field.value as E164Number | undefined}
          onChange={field.onChange}
          className="input-phone"
        />
      );

    case FormFieldType.DATE_PICKER:
      return <DatePickerField field={field} props={props} />;

    case FormFieldType.SKELETON:
      return renderSkeleton ? renderSkeleton(field) : null;

    case FormFieldType.SELECT:
      return (
        <Select onValueChange={field.onChange} defaultValue={field?.value}>
          <SelectTrigger className="shad-select-trigger">
            <SelectValue placeholder={placeholder} />
          </SelectTrigger>

          <SelectContent className="shad-select-content">
            {props.children}
          </SelectContent>
        </Select>
      );

    case FormFieldType.CHECKBOX:
      return (
        <div className="flex items-center gap-4">
          <Checkbox
            id={props?.name}
            checked={field?.value}
            onCheckedChange={field.onChange}
          />
          <label htmlFor={props?.name} className="checkbox-label">
            {props?.label}
          </label>
        </div>
      );
  }
};

const CustomFormField = (props: CustomProps) => {
  const { control, fieldType, name, label } = props;

  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState }) => (
        <Field data-invalid={fieldState.invalid}>
          {fieldType !== FormFieldType.CHECKBOX && label && (
            <FieldLabel htmlFor={field.name}>{label}</FieldLabel>
          )}
          <RenderInput field={field} props={props} />
          {fieldState.invalid && (
            <FieldError errors={[fieldState.error]} className="shad-error" />
          )}
        </Field>
      )}
    />
  );
};

export default CustomFormField;
