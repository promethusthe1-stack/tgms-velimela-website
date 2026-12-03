import { Send } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Field,
  Input,
  Select,
  Textarea,
} from "@/components/ui/input";

type EnquiryFormPreviewProps = {
  kind: "admission" | "contact";
};

const classOptions = [
  "Class VI",
  "Class VII",
  "Class VIII",
  "Class IX",
  "Class X",
  "Intermediate — first year",
  "Intermediate — second year",
];

const contactReasons = [
  "Admissions",
  "Certificates",
  "Examinations",
  "General enquiry",
];

export function EnquiryFormPreview({ kind }: EnquiryFormPreviewProps) {
  const isAdmission = kind === "admission";
  const prefix = isAdmission ? "admission" : "contact";

  return (
    <Card className="p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="font-serif text-2xl font-semibold text-navy-950">
            {isAdmission ? "Admission enquiry" : "Send an enquiry"}
          </h3>
          <p className="mt-1 text-xs leading-5 text-slate-600">
            Preview only. This form is not connected to the school office yet.
          </p>
        </div>
        <Badge variant="outline">Not yet active</Badge>
      </div>

      <form className="mt-6 grid gap-5 sm:grid-cols-2">
        <Field
          label={isAdmission ? "Student’s full name" : "Your name"}
          htmlFor={`${prefix}-name`}
          required
        >
          <Input
            id={`${prefix}-name`}
            name={isAdmission ? "studentName" : "name"}
            autoComplete="name"
            placeholder="Full name"
          />
        </Field>

        {isAdmission ? (
          <Field label="Parent or guardian name" htmlFor="admission-parent" required>
            <Input
              id="admission-parent"
              name="parentName"
              autoComplete="name"
              placeholder="Full name"
            />
          </Field>
        ) : null}

        <Field label="Phone number" htmlFor={`${prefix}-phone`} required>
          <Input
            id={`${prefix}-phone`}
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="10-digit mobile number"
          />
        </Field>

        <Field
          label={isAdmission ? "Class seeking admission" : "Reason for enquiry"}
          htmlFor={`${prefix}-reason`}
        >
          <Select id={`${prefix}-reason`} name="reason" defaultValue="">
            <option value="" disabled>
              {isAdmission ? "Select a class" : "Select a reason"}
            </option>
            {(isAdmission ? classOptions : contactReasons).map((option) => (
              <option key={option}>{option}</option>
            ))}
          </Select>
        </Field>

        <Field
          label="Message"
          htmlFor={`${prefix}-message`}
          hint="Do not send Aadhaar, bank details, passwords or identity documents through this form."
          className="sm:col-span-2"
        >
          <Textarea
            id={`${prefix}-message`}
            name="message"
            placeholder={
              isAdmission
                ? "Tell the school which class you are asking about and any questions you have."
                : "How can the school help?"
            }
          />
        </Field>

        <div className="flex items-start gap-3 sm:col-span-2">
          <input
            id={`${prefix}-consent`}
            name="consent"
            type="checkbox"
            className="mt-0.5 size-4 rounded border-slate-300 accent-navy-900"
          />
          <label
            htmlFor={`${prefix}-consent`}
            className="text-xs leading-5 text-slate-600"
          >
            I consent to the school using these details to respond to my
            enquiry.
          </label>
        </div>

        <div className="flex flex-wrap items-center gap-3 sm:col-span-2">
          <Button type="submit" disabled>
            <Send aria-hidden="true" />
            Submit enquiry
          </Button>
          <span className="text-xs text-slate-600">
            Enabled when the API and school mailbox are connected.
          </span>
        </div>
      </form>
    </Card>
  );
}
