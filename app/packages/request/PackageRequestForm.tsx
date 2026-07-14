"use client";

import {
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type ComponentType,
  type ReactNode,
} from "react";
import {
  Controller,
  FormProvider,
  useForm,
  useFormContext,
  useWatch,
  type FieldError,
} from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import {
  AlertTriangle,
  Check,
  CheckCircle2,
  ChevronDown,
  FileText,
  Info,
  LayoutTemplate,
  LoaderCircle,
  Map,
  MapPin,
  RotateCcw,
  Search,
  Send,
  ShieldCheck,
  SlidersHorizontal,
  Target,
  X,
  type LucideProps,
} from "lucide-react";
import { Toaster, toast } from "sonner";

import type {
  ApiResponse,
  CustomerStatus,
  OutputOption,
  PackageRequestData,
  PackageRequestFormValues,
  PackageRequestMeta,
  PackageRequestPayload,
  PackageRequestResponse,
  Purpose,
  RequestedOutputs,
  SelectOption,
} from "./package-request.types";

type IconComponent = ComponentType<LucideProps>;

const PURPOSE_OPTIONS: SelectOption<Purpose>[] = [
  { value: "sales_prospect", label: "Sales Prospect" },
  { value: "risk_review", label: "Risk Review" },
  { value: "policy_review", label: "Policy Review" },
  { value: "company_profiling", label: "Company Profiling" },
];

const CUSTOMER_STATUS_OPTIONS: SelectOption<CustomerStatus>[] = [
  { value: "all", label: "ทั้งหมด" },
  { value: "active", label: "Active Customer" },
  { value: "prospect", label: "Prospect" },
  {
    value: "active_and_prospect",
    label: "Active + Prospect",
  },
];

const PROVINCE_OPTIONS: SelectOption<string>[] = [
  { value: "กรุงเทพมหานคร", label: "กรุงเทพมหานคร" },
  { value: "กระบี่", label: "กระบี่" },
  { value: "กาญจนบุรี", label: "กาญจนบุรี" },
  { value: "กาฬสินธุ์", label: "กาฬสินธุ์" },
  { value: "กำแพงเพชร", label: "กำแพงเพชร" },
  { value: "ขอนแก่น", label: "ขอนแก่น" },
  { value: "จันทบุรี", label: "จันทบุรี" },
  { value: "ฉะเชิงเทรา", label: "ฉะเชิงเทรา" },
  { value: "ชลบุรี", label: "ชลบุรี" },
  { value: "ชัยนาท", label: "ชัยนาท" },
  { value: "ชัยภูมิ", label: "ชัยภูมิ" },
  { value: "ชุมพร", label: "ชุมพร" },
  { value: "เชียงราย", label: "เชียงราย" },
  { value: "เชียงใหม่", label: "เชียงใหม่" },
  { value: "ตรัง", label: "ตรัง" },
  { value: "ตราด", label: "ตราด" },
  { value: "ตาก", label: "ตาก" },
  { value: "นครนายก", label: "นครนายก" },
  { value: "นครปฐม", label: "นครปฐม" },
  { value: "นครพนม", label: "นครพนม" },
  { value: "นครราชสีมา", label: "นครราชสีมา" },
  { value: "นครศรีธรรมราช", label: "นครศรีธรรมราช" },
  { value: "นครสวรรค์", label: "นครสวรรค์" },
  { value: "นนทบุรี", label: "นนทบุรี" },
  { value: "นราธิวาส", label: "นราธิวาส" },
  { value: "น่าน", label: "น่าน" },
  { value: "บึงกาฬ", label: "บึงกาฬ" },
  { value: "บุรีรัมย์", label: "บุรีรัมย์" },
  { value: "ปทุมธานี", label: "ปทุมธานี" },
  { value: "ประจวบคีรีขันธ์", label: "ประจวบคีรีขันธ์" },
  { value: "ปราจีนบุรี", label: "ปราจีนบุรี" },
  { value: "ปัตตานี", label: "ปัตตานี" },
  { value: "พระนครศรีอยุธยา", label: "พระนครศรีอยุธยา" },
  { value: "พะเยา", label: "พะเยา" },
  { value: "พังงา", label: "พังงา" },
  { value: "พัทลุง", label: "พัทลุง" },
  { value: "พิจิตร", label: "พิจิตร" },
  { value: "พิษณุโลก", label: "พิษณุโลก" },
  { value: "เพชรบุรี", label: "เพชรบุรี" },
  { value: "เพชรบูรณ์", label: "เพชรบูรณ์" },
  { value: "แพร่", label: "แพร่" },
  { value: "ภูเก็ต", label: "ภูเก็ต" },
  { value: "มหาสารคาม", label: "มหาสารคาม" },
  { value: "มุกดาหาร", label: "มุกดาหาร" },
  { value: "แม่ฮ่องสอน", label: "แม่ฮ่องสอน" },
  { value: "ยโสธร", label: "ยโสธร" },
  { value: "ยะลา", label: "ยะลา" },
  { value: "ร้อยเอ็ด", label: "ร้อยเอ็ด" },
  { value: "ระนอง", label: "ระนอง" },
  { value: "ระยอง", label: "ระยอง" },
  { value: "ราชบุรี", label: "ราชบุรี" },
  { value: "ลพบุรี", label: "ลพบุรี" },
  { value: "ลำปาง", label: "ลำปาง" },
  { value: "ลำพูน", label: "ลำพูน" },
  { value: "เลย", label: "เลย" },
  { value: "ศรีสะเกษ", label: "ศรีสะเกษ" },
  { value: "สกลนคร", label: "สกลนคร" },
  { value: "สงขลา", label: "สงขลา" },
  { value: "สตูล", label: "สตูล" },
  { value: "สมุทรปราการ", label: "สมุทรปราการ" },
  { value: "สมุทรสงคราม", label: "สมุทรสงคราม" },
  { value: "สมุทรสาคร", label: "สมุทรสาคร" },
  { value: "สระแก้ว", label: "สระแก้ว" },
  { value: "สระบุรี", label: "สระบุรี" },
  { value: "สิงห์บุรี", label: "สิงห์บุรี" },
  { value: "สุโขทัย", label: "สุโขทัย" },
  { value: "สุพรรณบุรี", label: "สุพรรณบุรี" },
  { value: "สุราษฎร์ธานี", label: "สุราษฎร์ธานี" },
  { value: "สุรินทร์", label: "สุรินทร์" },
  { value: "หนองคาย", label: "หนองคาย" },
  { value: "หนองบัวลำภู", label: "หนองบัวลำภู" },
  { value: "อ่างทอง", label: "อ่างทอง" },
  { value: "อำนาจเจริญ", label: "อำนาจเจริญ" },
  { value: "อุดรธานี", label: "อุดรธานี" },
  { value: "อุตรดิตถ์", label: "อุตรดิตถ์" },
  { value: "อุทัยธานี", label: "อุทัยธานี" },
  { value: "อุบลราชธานี", label: "อุบลราชธานี" },
];

const OUTPUT_OPTIONS: OutputOption[] = [
  {
    id: "active_customer_policy_depth",
    label: "Active Customer Policy Depth",
    helper:
      "ข้อมูลลูกค้าปัจจุบัน กรมธรรม์ Premium Loss และ %LR",
    defaultChecked: true,
    sensitive: false,
  },
  {
    id: "prospect_policy_depth",
    label: "Prospect Policy Depth",
    helper:
      "ข้อมูลบริษัทเป้าหมาย Queue Quotation Occupancy และ Premium",
    defaultChecked: true,
    sensitive: false,
  },
  {
    id: "company_profiling",
    label: "Company Profiling / Risk Assessment",
    helper:
      "Profile บริษัท Financial Summary Risk Card และ Recommendation",
    defaultChecked: true,
    sensitive: false,
  },
  {
    id: "map_view",
    label: "Map View",
    helper:
      "แสดงข้อมูลบนแผนที่ พื้นที่ จังหวัด และ Exposure",
    defaultChecked: true,
    sensitive: false,
  },
  {
    id: "linkage_board_members",
    label: "Linkage / Board Members",
    helper: "ข้อมูลกรรมการและความเชื่อมโยงบริษัท",
    defaultChecked: false,
    sensitive: true,
  },
  {
    id: "flood_risk_detail",
    label: "Flood Risk Detail",
    helper:
      "รายละเอียดน้ำท่วม ความเสี่ยง และ Prediction Layer",
    defaultChecked: false,
    sensitive: true,
  },
  {
    id: "full_policy_table",
    label: "Full Policy Table",
    helper: "ตาราง Policy รายละเอียดระดับ Row",
    defaultChecked: false,
    sensitive: true,
  },
  {
    id: "excel_export",
    label: "Excel Export",
    helper: "ส่งออกเป็นไฟล์ Excel",
    defaultChecked: false,
    sensitive: true,
  },
];

const DEFAULT_OUTPUTS = Object.fromEntries(
  OUTPUT_OPTIONS.map((item) => [
    item.id,
    item.defaultChecked,
  ]),
) as RequestedOutputs;

const DEFAULT_FORM: PackageRequestFormValues = {
  requestTitle: "",
  purpose: "sales_prospect",
  provinces: ["เชียงใหม่"],
  companySearchText: "",
  taxId: "",
  businessType: "",
  customerStatus: "active_and_prospect",
  contact: "",
  note: "",
  outputs: DEFAULT_OUTPUTS,
};

const packageRequestSchema = z.object({
  requestTitle: z
    .string()
    .trim()
    .min(1, "กรุณากรอก Request Title"),
  purpose: z.enum([
    "sales_prospect",
    "risk_review",
    "policy_review",
    "company_profiling",
  ]),
  provinces: z
    .array(z.string())
    .min(1, "กรุณาเลือกจังหวัด"),
  companySearchText: z.string(),
  taxId: z.string(),
  businessType: z.string(),
  customerStatus: z.enum([
    "all",
    "active",
    "prospect",
    "active_and_prospect",
  ]),
  contact: z
    .string()
    .trim()
    .min(1, "กรุณากรอกช่องทางติดต่อ"),
  note: z.string(),
  outputs: z.object({
    active_customer_policy_depth: z.boolean(),
    prospect_policy_depth: z.boolean(),
    company_profiling: z.boolean(),
    map_view: z.boolean(),
    linkage_board_members: z.boolean(),
    flood_risk_detail: z.boolean(),
    full_policy_table: z.boolean(),
    excel_export: z.boolean(),
  }),
});

function getOptionLabel<T extends string>(
  options: SelectOption<T>[],
  value: T,
): string {
  return (
    options.find((item) => item.value === value)?.label ??
    value
  );
}

function buildPayload(
  values: PackageRequestFormValues,
): PackageRequestPayload {
  return {
    request_title: values.requestTitle.trim(),
    purpose: values.purpose,
    contact: values.contact.trim(),
    scope: {
      provinces: values.provinces,
      districts: [],
      tax_ids: values.taxId.trim()
        ? [values.taxId.trim()]
        : [],
      company_search_text:
        values.companySearchText.trim(),
      business_type: values.businessType.trim()
        ? [values.businessType.trim()]
        : [],
      customer_status: values.customerStatus,
    },
    requested_outputs: values.outputs,
    note: values.note.trim(),
  };
}

async function submitPackageRequest(
  payload: PackageRequestPayload,
): Promise<PackageRequestResponse> {
  await new Promise((resolve) =>
    window.setTimeout(resolve, 750),
  );

  const data: PackageRequestData = {
    request_id: `REQ_${Date.now()}`,
    status: "pending_admin_review",
    payload,
  };

  const meta: PackageRequestMeta = {
    submitted_at: new Date().toISOString(),
  };

  const response: ApiResponse<
    PackageRequestData,
    PackageRequestMeta
  > = {
    success: true,
    message: "Request submitted successfully",
    data,
    meta,
    errors: [],
  };

  return response;
}

interface SectionCardProps {
  title: string;
  description: string;
  icon: IconComponent;
  badge?: ReactNode;
  children: ReactNode;
}

function SectionCard({
  title,
  description,
  icon: Icon,
  badge,
  children,
}: SectionCardProps) {
  return (
    <section className="card rounded-[1.75rem] p-5 sm:p-6">
      <div className="mb-5 flex items-start justify-between gap-4">
        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brand-50 text-brand-700 ring-1 ring-brand-100">
            <Icon className="h-6 w-6" />
          </div>

          <div>
            <h2 className="text-lg font-black text-ink-950">
              {title}
            </h2>

            <p className="mt-1 text-sm leading-6 text-ink-500">
              {description}
            </p>
          </div>
        </div>

        {badge}
      </div>

      {children}
    </section>
  );
}

type TextFieldName =
  | "requestTitle"
  | "companySearchText"
  | "taxId"
  | "businessType"
  | "contact";

interface InputFieldProps {
  label: string;
  name: TextFieldName;
  placeholder?: string;
  required?: boolean;
  helper?: string;
  type?: "text" | "email" | "tel";
}

function InputField({
  label,
  name,
  placeholder = "",
  required = false,
  helper = "",
  type = "text",
}: InputFieldProps) {
  const {
    register,
    formState: { errors },
  } = useFormContext<PackageRequestFormValues>();

  const error = errors[name] as FieldError | undefined;

  return (
    <label className="block">
      <div className="mb-1.5 flex items-center justify-between gap-2">
        <span className="text-sm font-black text-ink-800">
          {label}
          {required ? (
            <span className="ml-1 text-accent-500">*</span>
          ) : null}
        </span>

        {helper ? (
          <span className="text-xs font-bold text-ink-400">
            {helper}
          </span>
        ) : null}
      </div>

      <input
        {...register(name)}
        type={type}
        placeholder={placeholder}
        className={`focus-ring h-12 w-full rounded-2xl border bg-white/90 px-4 text-sm font-semibold text-ink-800 placeholder:text-ink-400 ${
          error
            ? "border-accent-300"
            : "border-ink-200"
        }`}
      />

      {error?.message ? (
        <p className="mt-1.5 text-xs font-bold text-accent-600">
          {error.message}
        </p>
      ) : null}
    </label>
  );
}

function TextareaField() {
  const { register } =
    useFormContext<PackageRequestFormValues>();

  return (
    <label className="block">
      <div className="mb-1.5 flex items-center justify-between gap-2">
        <span className="text-sm font-black text-ink-800">
          Note
        </span>

        <span className="text-xs font-bold text-ink-400">
          optional
        </span>
      </div>

      <textarea
        {...register("note")}
        rows={4}
        placeholder="รายละเอียดเพิ่มเติม เช่น ต้องการใช้ประชุมฝ่ายขาย หรือต้องการดูเฉพาะบางกลุ่ม"
        className="focus-ring w-full resize-none rounded-2xl border border-ink-200 bg-white/90 px-4 py-3 text-sm font-semibold leading-6 text-ink-800 placeholder:text-ink-400"
      />
    </label>
  );
}

interface CustomSelectProps<T extends string> {
  label: string;
  value: T;
  options: SelectOption<T>[];
  onChange: (value: T) => void;
  required?: boolean;
  helper?: string;
  searchable?: boolean;
  placeholder?: string;
  icon?: IconComponent;
  error?: string;
}

function CustomSelect<T extends string>({
  label,
  value,
  options,
  onChange,
  required = false,
  helper = "",
  searchable = false,
  placeholder = "เลือกรายการ",
  icon: SelectIcon = SlidersHorizontal,
  error,
}: CustomSelectProps<T>) {
  const selectId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);

  const [isOpen, setIsOpen] = useState(false);
  const [keyword, setKeyword] = useState("");

  const selectedLabel =
    options.find((item) => item.value === value)?.label ??
    placeholder;

  const filteredOptions = useMemo(() => {
    const normalizedKeyword = keyword
      .trim()
      .toLocaleLowerCase("th-TH");

    if (!normalizedKeyword) {
      return options;
    }

    return options.filter((item) =>
      item.label
        .toLocaleLowerCase("th-TH")
        .includes(normalizedKeyword),
    );
  }, [keyword, options]);

  useEffect(() => {
    function handlePointerDown(event: PointerEvent) {
      const target = event.target as Node;

      if (
        rootRef.current &&
        !rootRef.current.contains(target)
      ) {
        setIsOpen(false);
        setKeyword("");
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
        setKeyword("");
      }
    }

    document.addEventListener(
      "pointerdown",
      handlePointerDown,
    );

    document.addEventListener(
      "keydown",
      handleKeyDown,
    );

    return () => {
      document.removeEventListener(
        "pointerdown",
        handlePointerDown,
      );

      document.removeEventListener(
        "keydown",
        handleKeyDown,
      );
    };
  }, []);

  useEffect(() => {
    if (!isOpen || !searchable) {
      return;
    }

    const frameId = window.requestAnimationFrame(() => {
      searchRef.current?.focus();
    });

    return () => {
      window.cancelAnimationFrame(frameId);
    };
  }, [isOpen, searchable]);

  function selectOption(selectedValue: T) {
    onChange(selectedValue);
    setIsOpen(false);
    setKeyword("");
  }

  return (
    <div className="block">
      <div className="mb-1.5 flex items-center justify-between gap-2">
        <label
          htmlFor={selectId}
          className="text-sm font-black text-ink-800"
        >
          {label}

          {required ? (
            <span className="ml-1 text-accent-500">*</span>
          ) : null}
        </label>

        {helper ? (
          <span className="text-xs font-bold text-ink-400">
            {helper}
          </span>
        ) : null}
      </div>

      <div
        ref={rootRef}
        data-select-root
        className={`relative ${
          isOpen ? "is-open" : ""
        }`}
      >
        <button
          id={selectId}
          type="button"
          aria-haspopup="listbox"
          aria-expanded={isOpen}
          onClick={() => {
            if (isOpen) {
              setKeyword("");
            }

            setIsOpen((current) => !current);
          }}
          className={`premium-select-trigger focus-ring flex h-12 w-full items-center justify-between gap-3 rounded-2xl border bg-white px-4 text-left shadow-sm transition hover:border-brand-300 hover:shadow-md ${
            error
              ? "border-accent-300"
              : "border-ink-200"
          }`}
        >
          <span className="flex min-w-0 items-center gap-3">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-700">
              <SelectIcon className="h-4 w-4" />
            </span>

            <span className="truncate text-sm font-black text-ink-900">
              {selectedLabel}
            </span>
          </span>

          <ChevronDown className="select-chevron h-5 w-5 shrink-0 text-brand-700 transition duration-200" />
        </button>

        {isOpen ? (
          <div className="premium-select-menu absolute left-0 right-0 z-50 mt-2 overflow-hidden rounded-2xl border border-brand-100 bg-white shadow-premium">
            {searchable ? (
              <div className="border-b border-ink-100 bg-ink-50/70 p-3">
                <div className="relative">
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-400" />

                  <input
                    ref={searchRef}
                    value={keyword}
                    onChange={(event) =>
                      setKeyword(event.target.value)
                    }
                    type="text"
                    placeholder="ค้นหา..."
                    autoComplete="off"
                    className="focus-ring h-10 w-full rounded-xl border border-ink-200 bg-white pl-10 pr-3 text-sm font-semibold text-ink-800 placeholder:text-ink-400"
                  />
                </div>
              </div>
            ) : null}

            <div
              role="listbox"
              className="custom-scrollbar max-h-72 overflow-y-auto p-2"
            >
              {filteredOptions.length ? (
                filteredOptions.map((item) => {
                  const isSelected =
                    item.value === value;

                  return (
                    <button
                      key={item.value}
                      type="button"
                      role="option"
                      aria-selected={isSelected}
                      onClick={() =>
                        selectOption(item.value)
                      }
                      className={`premium-select-option flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition ${
                        isSelected ? "is-selected" : ""
                      }`}
                    >
                      <span className="truncate text-sm font-bold">
                        {item.label}
                      </span>

                      <Check
                        className={`h-4 w-4 shrink-0 text-brand-700 transition ${
                          isSelected
                            ? "opacity-100"
                            : "opacity-0"
                        }`}
                      />
                    </button>
                  );
                })
              ) : (
                <div className="px-4 py-8 text-center">
                  <Search className="mx-auto h-6 w-6 text-ink-300" />

                  <p className="mt-2 text-sm font-bold text-ink-400">
                    ไม่พบรายการที่ค้นหา
                  </p>
                </div>
              )}
            </div>
          </div>
        ) : null}
      </div>

      {error ? (
        <p className="mt-1.5 text-xs font-bold text-accent-600">
          {error}
        </p>
      ) : null}
    </div>
  );
}

function RequestInfoSection() {
  const {
    control,
    formState: { errors },
  } = useFormContext<PackageRequestFormValues>();

  return (
    <SectionCard
      title="1. Request Info"
      description="ข้อมูลพื้นฐานของคำขอ ใช้ให้ Admin เข้าใจว่าต้องการข้อมูลเพื่ออะไร"
      icon={FileText}
    >
      <div className="grid gap-5 md:grid-cols-2">
        <InputField
          label="Request Title"
          name="requestTitle"
          placeholder="เช่น ขอข้อมูลบริษัทกลุ่มก่อสร้างในเชียงใหม่"
          required
        />

        <Controller
          control={control}
          name="purpose"
          render={({ field }) => (
            <CustomSelect
              label="Purpose"
              value={field.value}
              options={PURPOSE_OPTIONS}
              onChange={field.onChange}
              required
              icon={Target}
              error={errors.purpose?.message}
            />
          )}
        />
      </div>
    </SectionCard>
  );
}

function TargetScopeSection() {
  const {
    control,
    formState: { errors },
  } = useFormContext<PackageRequestFormValues>();

  return (
    <SectionCard
      title="2. Target Scope"
      description="เลือกพื้นที่ บริษัท หรือประเภทกิจการที่ต้องการให้ระบบใช้เป็น Filter หลัก"
      icon={Map}
      badge={
        <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-black text-brand-700 ring-1 ring-brand-100">
          Required Scope
        </span>
      }
    >
      <div className="space-y-5">
        <Controller
          control={control}
          name="provinces"
          render={({ field }) => (
            <CustomSelect
              label="จังหวัด / พื้นที่"
              value={field.value[0] ?? ""}
              options={PROVINCE_OPTIONS}
              onChange={(province) =>
                field.onChange([province])
              }
              required
              helper="เลือก 1 จังหวัดจาก 77 จังหวัด"
              searchable
              placeholder="เลือกจังหวัด"
              icon={MapPin}
              error={errors.provinces?.message}
            />
          )}
        />

        <div className="grid gap-5 md:grid-cols-2">
          <InputField
            label="Company Name"
            name="companySearchText"
            placeholder="ค้นหาชื่อบริษัท"
            helper="optional"
          />

          <InputField
            label="Tax ID"
            name="taxId"
            placeholder="เลขทะเบียน / Tax ID"
            helper="optional"
          />

          <InputField
            label="Business Type"
            name="businessType"
            placeholder="เช่น ก่อสร้าง โรงงาน โลจิสติกส์"
            helper="optional"
          />

          <Controller
            control={control}
            name="customerStatus"
            render={({ field }) => (
              <CustomSelect
                label="Customer Status"
                value={field.value}
                options={CUSTOMER_STATUS_OPTIONS}
                onChange={field.onChange}
                required
                helper="Required"
                icon={SlidersHorizontal}
                error={errors.customerStatus?.message}
              />
            )}
          />
        </div>
      </div>
    </SectionCard>
  );
}

function OutputCheckboxCard({
  item,
}: {
  item: OutputOption;
}) {
  const { control } =
    useFormContext<PackageRequestFormValues>();

  return (
    <Controller
      control={control}
      name={`outputs.${item.id}` as const}
      render={({ field }) => {
        const checked = Boolean(field.value);

        return (
          <label
            className={`option-card cursor-pointer rounded-2xl border p-4 ${
              checked
                ? "border-brand-300 bg-brand-50"
                : "border-ink-200 bg-white/85"
            }`}
          >
            <div className="flex gap-4">
              <input
                ref={field.ref}
                name={field.name}
                type="checkbox"
                checked={checked}
                onBlur={field.onBlur}
                onChange={(event) =>
                  field.onChange(event.target.checked)
                }
                className="mt-1 h-4 w-4 rounded border-ink-300 text-brand-700 focus:ring-brand-600"
              />

              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-sm font-black text-ink-950">
                    {item.label}
                  </span>

                  {item.sensitive ? (
                    <span className="rounded-full bg-accent-50 px-2 py-0.5 text-[10px] font-black uppercase tracking-wide text-accent-700 ring-1 ring-accent-200">
                      Admin Sensitive
                    </span>
                  ) : (
                    <span className="rounded-full bg-brand-100 px-2 py-0.5 text-[10px] font-black uppercase tracking-wide text-brand-700 ring-1 ring-brand-200">
                      Default
                    </span>
                  )}
                </div>

                <p className="mt-1 text-xs leading-5 text-ink-500">
                  {item.helper}
                </p>
              </div>
            </div>
          </label>
        );
      }}
    />
  );
}

function DesiredOutputSection() {
  const {
    formState: { errors },
  } = useFormContext<PackageRequestFormValues>();

  const outputError =
    errors.root?.outputs?.message;

  return (
    <SectionCard
      title="3. Desired Output"
      description="Requester เลือกผลลัพธ์ที่อยากดู ไม่ต้องเลือก Field ลึกเอง เพราะ Admin จะกำหนด Data Depth ทีหลัง"
      icon={LayoutTemplate}
    >
      {outputError ? (
        <div className="mb-4 flex items-start gap-3 rounded-2xl border border-accent-200 bg-accent-50 p-4 text-accent-700">
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0" />

          <p className="text-sm font-bold">
            {outputError}
          </p>
        </div>
      ) : null}

      <div className="grid gap-3 lg:grid-cols-2">
        {OUTPUT_OPTIONS.map((item) => (
          <OutputCheckboxCard
            key={item.id}
            item={item}
          />
        ))}
      </div>
    </SectionCard>
  );
}

function ContactSection() {
  return (
    <SectionCard
      title="4. Contact"
      description="ช่องทางสำหรับส่งลิงก์ Package หลังจาก Admin Confirm และ Generate"
      icon={Send}
    >
      <div className="grid gap-5 md:grid-cols-2">
        <InputField
          label="Contact"
          name="contact"
          placeholder="email / line / phone"
          helper="ใช้ส่ง Package Link"
          required
        />

        <TextareaField />
      </div>
    </SectionCard>
  );
}

function RequestSummaryPanel() {
  const { control } =
    useFormContext<PackageRequestFormValues>();

  const customerStatus = useWatch({
    control,
    name: "customerStatus",
  });

  const provinces = useWatch({
    control,
    name: "provinces",
  });

  const outputs = useWatch({
    control,
    name: "outputs",
  });

  const selectedOutputCount = Object.values(
    outputs ?? {},
  ).filter(Boolean).length;

  const summaryItems = [
    {
      label: "Default Status",
      value: getOptionLabel(
        CUSTOMER_STATUS_OPTIONS,
        customerStatus,
      ),
    },
    {
      label: "Selected Province",
      value: provinces?.length
        ? provinces.join(", ")
        : "ยังไม่ได้เลือก",
    },
    {
      label: "Selected Outputs",
      value: `${selectedOutputCount} รายการ`,
    },
  ];

  return (
    <section className="glass rounded-[1.75rem] p-5 shadow-soft">
      <div className="flex items-start gap-4">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#11196f] text-white">
          <ShieldCheck className="h-6 w-6" />
        </div>

        <div>
          <h2 className="text-lg font-black text-ink-950">
            Requester Scope Only
          </h2>

          <p className="mt-1 text-sm leading-6 text-ink-500">
            หน้านี้มีไว้กรอก Filter เท่านั้น ส่วน
            Package Template, Data Depth, Masking,
            Expire และ Delivery ให้ Admin ตัดสินใจ
          </p>
        </div>
      </div>

      <div className="mt-5 grid gap-3">
        {summaryItems.map((item) => (
          <div
            key={item.label}
            className="rounded-2xl border border-brand-100 bg-white/85 p-4 transition hover:border-brand-200 hover:shadow-sm"
          >
            <p className="text-xs font-black uppercase tracking-wide text-brand-500">
              {item.label}
            </p>

            <p className="mt-1 text-sm font-black text-ink-900">
              {item.value}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

function PayloadPreview() {
  const { control } =
    useFormContext<PackageRequestFormValues>();

  const values = useWatch({ control });

  const payload = useMemo(
    () =>
      buildPayload(
        values as PackageRequestFormValues,
      ),
    [values],
  );

  const [isVisible, setIsVisible] = useState(true);

  return (
    <section className="card rounded-[1.75rem] p-5 sm:p-6">
      <div className="mb-5 flex items-start justify-between gap-4">
        <div>
          <h2 className="text-lg font-black text-ink-950">
            Payload Preview
          </h2>

          <p className="mt-1 text-sm leading-6 text-ink-500">
            ตัวอย่างข้อมูลที่จะส่งเป็น Request ให้
            Admin Review
          </p>
        </div>

        <button
          type="button"
          onClick={() =>
            setIsVisible((current) => !current)
          }
          className="rounded-xl border border-brand-200 bg-brand-50 px-4 py-2 text-xs font-black text-brand-700 transition hover:border-brand-300 hover:bg-brand-100"
        >
          {isVisible ? "Hide" : "Show"}
        </button>
      </div>

      {isVisible ? (
        <pre className="custom-scrollbar max-h-[460px] overflow-auto rounded-[1.5rem] border border-brand-900 bg-[#080d45] p-5 text-xs leading-6 text-blue-100">
          {JSON.stringify(payload, null, 2)}
        </pre>
      ) : (
        <div className="rounded-2xl border border-brand-100 bg-brand-50/60 px-4 py-8 text-center">
          <Info className="mx-auto h-6 w-6 text-brand-500" />

          <p className="mt-2 text-sm font-bold text-brand-700">
            Payload Preview ถูกซ่อนอยู่
          </p>
        </div>
      )}
    </section>
  );
}

interface ConfirmModalProps {
  values: PackageRequestFormValues;
  isSubmitting: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

function ConfirmModal({
  values,
  isSubmitting,
  onClose,
  onConfirm,
}: ConfirmModalProps) {
  const selectedOutputs = Object.values(
    values.outputs,
  ).filter(Boolean).length;

  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center bg-ink-950/55 px-4 backdrop-blur-sm"
      role="presentation"
      onMouseDown={(event) => {
        if (
          event.target === event.currentTarget &&
          !isSubmitting
        ) {
          onClose();
        }
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="confirm-title"
        className="glass animate-fade-up w-full max-w-2xl rounded-[2rem] p-4 shadow-premium"
      >
        <div className="rounded-[1.5rem] bg-white p-6">
          <div className="flex items-start justify-between gap-5">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.2em] text-brand-600">
                Confirmation
              </p>

              <h2
                id="confirm-title"
                className="mt-2 text-2xl font-black text-ink-950"
              >
                Submit Filter Request?
              </h2>

              <p className="mt-2 text-sm leading-6 text-ink-500">
                Request นี้จะถูกส่งให้ Admin Review
                เพื่อกำหนด Package, Data Depth,
                Security และ Delivery
              </p>
            </div>

            <button
              type="button"
              onClick={onClose}
              disabled={isSubmitting}
              className="rounded-xl border border-ink-200 p-2 text-ink-500 transition hover:bg-ink-50 disabled:cursor-not-allowed disabled:opacity-50"
              aria-label="Close confirmation"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {[
              {
                label: "Purpose",
                value: getOptionLabel(
                  PURPOSE_OPTIONS,
                  values.purpose,
                ),
              },
              {
                label: "Province",
                value:
                  values.provinces[0] ??
                  "ยังไม่ได้เลือก",
              },
              {
                label: "Customer Status",
                value: getOptionLabel(
                  CUSTOMER_STATUS_OPTIONS,
                  values.customerStatus,
                ),
              },
              {
                label: "Selected Outputs",
                value: `${selectedOutputs} รายการ`,
              },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-brand-100 bg-brand-50/50 p-4"
              >
                <p className="text-xs font-black uppercase tracking-wide text-brand-500">
                  {item.label}
                </p>

                <p className="mt-1 text-sm font-black text-ink-900">
                  {item.value}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={onClose}
              disabled={isSubmitting}
              className="rounded-2xl border border-ink-200 bg-white px-5 py-3 text-sm font-black text-ink-700 transition hover:bg-ink-50 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Cancel
            </button>

            <button
              type="button"
              onClick={onConfirm}
              disabled={isSubmitting}
              className="flex items-center justify-center gap-2 rounded-2xl bg-accent-500 px-5 py-3 text-sm font-black text-white shadow-soft transition hover:-translate-y-0.5 hover:bg-accent-600 disabled:cursor-wait disabled:translate-y-0 disabled:opacity-70"
            >
              {isSubmitting ? (
                <>
                  <LoaderCircle className="h-4 w-4 animate-spin" />
                  Submitting...
                </>
              ) : (
                <>
                  <Send className="h-4 w-4" />
                  Submit Request
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

interface SuccessModalProps {
  response: PackageRequestResponse;
  onClose: () => void;
  onNewRequest: () => void;
}

function SuccessModal({
  response,
  onClose,
  onNewRequest,
}: SuccessModalProps) {
  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center bg-ink-950/55 px-4 backdrop-blur-sm"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="success-title"
        className="glass animate-fade-up w-full max-w-xl rounded-[2rem] p-4 shadow-premium"
      >
        <div className="rounded-[1.5rem] bg-white p-6">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl bg-brand-50 text-brand-700 ring-1 ring-brand-100">
            <CheckCircle2 className="h-8 w-8" />
          </div>

          <div className="mt-5 text-center">
            <h2
              id="success-title"
              className="text-2xl font-black text-ink-950"
            >
              ส่ง Request แล้ว
            </h2>

            <p className="mt-2 text-sm leading-6 text-ink-500">
              คำขอถูกส่งให้ Admin Review แล้ว
              หลังจาก Admin กำหนด Package, Data
              Depth, Security และ Delivery
              ระบบจะส่งลิงก์ให้ตามช่องทางติดต่อ
            </p>
          </div>

          <div className="mt-6 rounded-2xl bg-[#080d45] p-4">
            <pre className="custom-scrollbar max-h-52 overflow-auto text-xs leading-6 text-blue-100">
              {JSON.stringify(response, null, 2)}
            </pre>
          </div>

          <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={onClose}
              className="rounded-2xl border border-ink-200 bg-white px-5 py-3 text-sm font-black text-ink-700 transition hover:bg-ink-50"
            >
              Close
            </button>

            <button
              type="button"
              onClick={onNewRequest}
              className="rounded-2xl bg-brand-700 px-5 py-3 text-sm font-black text-white shadow-soft transition hover:-translate-y-0.5 hover:bg-brand-800"
            >
              New Request
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function FormContent() {
  return (
    <div className="grid gap-6 lg:grid-cols-[1.05fr_.95fr]">
      <form
        id="package-request-form"
        className="space-y-6"
      >
        <RequestInfoSection />
        <TargetScopeSection />
        <DesiredOutputSection />
        <ContactSection />
      </form>

      <aside className="space-y-6 lg:sticky lg:top-6 lg:self-start">
        <RequestSummaryPanel />
        <PayloadPreview />
      </aside>
    </div>
  );
}

export default function PackageRequestForm() {
  const methods = useForm<PackageRequestFormValues>({
    resolver: zodResolver(packageRequestSchema),
    mode: "onSubmit",
    reValidateMode: "onChange",
    defaultValues: DEFAULT_FORM,
  });

  const {
    handleSubmit,
    reset,
    setError,
    clearErrors,
  } = methods;

  const [pendingValues, setPendingValues] =
    useState<PackageRequestFormValues | null>(null);

  const [isSubmitting, setIsSubmitting] =
    useState(false);

  const [response, setResponse] =
    useState<PackageRequestResponse | null>(null);

  function resetForm() {
    reset(DEFAULT_FORM);
    clearErrors();
    setPendingValues(null);
    setResponse(null);
    toast.info("Reset form แล้ว");
  }

  const openConfirmation = handleSubmit((values) => {
    const hasSelectedOutput = Object.values(
      values.outputs,
    ).some(Boolean);

    if (!hasSelectedOutput) {
      setError("root.outputs", {
        type: "manual",
        message:
          "กรุณาเลือก Desired Output อย่างน้อย 1 รายการ",
      });

      toast.error(
        "กรุณาเลือก Desired Output อย่างน้อย 1 รายการ",
      );

      return;
    }

    clearErrors("root.outputs");
    setPendingValues(values);
  });

  async function confirmSubmission() {
    if (!pendingValues || isSubmitting) {
      return;
    }

    setIsSubmitting(true);

    try {
      const payload = buildPayload(pendingValues);
      const result =
        await submitPackageRequest(payload);

      setResponse(result);
      setPendingValues(null);

      toast.success("ส่ง Filter Request สำเร็จ");
    } catch (error) {
      const message =
        error instanceof Error
          ? error.message
          : "เกิดข้อผิดพลาดในการส่งข้อมูล";

      toast.error(message);
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <FormProvider {...methods}>
      <Toaster
        position="top-right"
        richColors
        closeButton
      />

      <main className="mx-auto min-h-screen max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <section className="animate-fade-up">
          <header className="mb-6 overflow-hidden rounded-[2rem] border border-brand-200 bg-white shadow-premium">
            <div className="h-1.5 bg-accent-500" />

            <div className="relative overflow-hidden bg-gradient-to-br from-[#11196f] via-[#18259f] to-[#283bd8] px-5 py-6 text-white sm:px-7 lg:px-8">
              <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full border border-white/10" />
              <div className="pointer-events-none absolute -right-10 -top-10 h-48 w-48 rounded-full border border-white/10" />
              <div className="pointer-events-none absolute bottom-0 left-1/3 h-px w-2/3 bg-gradient-to-r from-transparent via-white/30 to-transparent" />

              <div className="relative flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                <div>
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/[0.12] ring-1 ring-white/20 backdrop-blur">
                      <ShieldCheck className="h-6 w-6" />
                    </div>

                    <div>
                      <p className="text-xs font-black uppercase tracking-[0.2em] text-blue-200">
                        Dhipaya Insurance Intelligence
                      </p>

                      <p className="mt-0.5 text-xs font-bold text-white/65">
                        Enterprise Package Request Portal
                      </p>
                    </div>
                  </div>

                  <h1 className="mt-5 max-w-4xl text-3xl font-black tracking-tight text-white sm:text-4xl">
                    กรอก Filter เพื่อขอข้อมูล Package
                  </h1>

                  <p className="mt-3 max-w-3xl text-sm leading-6 text-blue-100/85 sm:text-base">
                    ระบุความต้องการทางธุรกิจ พื้นที่
                    บริษัทเป้าหมาย และผลลัพธ์ที่ต้องการ
                    โดย Admin จะเป็นผู้กำหนดระดับข้อมูล
                    ความปลอดภัย และรูปแบบการส่งมอบ
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={resetForm}
                    className="flex items-center gap-2 rounded-2xl border border-white/25 bg-white/10 px-5 py-3 text-sm font-black text-white backdrop-blur transition hover:-translate-y-0.5 hover:bg-white/20"
                  >
                    <RotateCcw className="h-4 w-4" />
                    Reset
                  </button>

                  <button
                    type="submit"
                    form="package-request-form"
                    onClick={openConfirmation}
                    className="flex items-center gap-2 rounded-2xl bg-accent-500 px-5 py-3 text-sm font-black text-white shadow-soft transition hover:-translate-y-0.5 hover:bg-accent-600"
                  >
                    <Send className="h-4 w-4" />
                    Submit Request
                  </button>
                </div>
              </div>
            </div>
          </header>

          <FormContent />
        </section>
      </main>

      {pendingValues ? (
        <ConfirmModal
          values={pendingValues}
          isSubmitting={isSubmitting}
          onClose={() => {
            if (!isSubmitting) {
              setPendingValues(null);
            }
          }}
          onConfirm={confirmSubmission}
        />
      ) : null}

      {response ? (
        <SuccessModal
          response={response}
          onClose={() => setResponse(null)}
          onNewRequest={resetForm}
        />
      ) : null}
    </FormProvider>
  );
}