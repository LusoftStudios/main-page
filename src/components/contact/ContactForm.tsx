"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { sendContact } from "@/actions/sendContact";
import { cn } from "@/lib/utils";

const projectTypeKeys = ["web", "mobile", "cloud", "ai", "other"] as const;
const timelineKeys = ["asap", "short", "medium", "exploring"] as const;
const budgetKeys = ["under5k", "5to15k", "15to50k", "over50k", "unsure"] as const;

export function ContactForm() {
  const t = useTranslations("contact.form");
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");

  const schema = z.object({
    name: z.string().min(2, t("validation.nameMin")),
    email: z.string().email(t("validation.emailInvalid")),
    phone: z.string().optional(),
    projectType: z.string().min(1),
    timeline: z.string().min(1),
    budget: z.string().optional(),
    message: z.string().min(10, t("validation.messageMin")),
    website: z.string().max(0).optional(),
  });

  type FormData = z.infer<typeof schema>;

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { website: "" },
  });

  const onSubmit = async (data: FormData) => {
    setStatus("idle");
    const result = await sendContact({
      ...data,
      projectType: t(`projectTypes.${data.projectType as (typeof projectTypeKeys)[number]}`),
      timeline: t(`timelines.${data.timeline as (typeof timelineKeys)[number]}`),
      budget: data.budget
        ? t(`budgets.${data.budget as (typeof budgetKeys)[number]}`)
        : undefined,
    });

    if (result.success) {
      setStatus("success");
      reset();
    } else {
      setStatus("error");
    }
  };

  const fieldClass = (hasError: boolean) =>
    cn(
      "w-full rounded-xl border bg-card px-4 py-3 text-sm transition-colors",
      "border-card-border focus:border-accent focus:outline-none",
      hasError && "border-red-500",
    );

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
      <input
        type="text"
        {...register("website")}
        tabIndex={-1}
        autoComplete="off"
        className="absolute left-[-9999px] h-0 w-0 opacity-0"
        aria-hidden="true"
      />

      <div>
        <label htmlFor="name" className="mb-2 block text-sm font-medium">
          {t("name")}
        </label>
        <input
          id="name"
          {...register("name")}
          placeholder={t("namePlaceholder")}
          className={fieldClass(!!errors.name)}
        />
        {errors.name && (
          <p className="mt-1 text-xs text-red-400">{errors.name.message}</p>
        )}
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="email" className="mb-2 block text-sm font-medium">
            {t("email")}
          </label>
          <input
            id="email"
            type="email"
            {...register("email")}
            placeholder={t("emailPlaceholder")}
            className={fieldClass(!!errors.email)}
          />
          {errors.email && (
            <p className="mt-1 text-xs text-red-400">{errors.email.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="phone" className="mb-2 block text-sm font-medium">
            {t("phone")}
          </label>
          <input
            id="phone"
            type="tel"
            {...register("phone")}
            placeholder={t("phonePlaceholder")}
            className="w-full rounded-xl border border-card-border bg-card px-4 py-3 text-sm transition-colors focus:border-accent focus:outline-none"
          />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="projectType" className="mb-2 block text-sm font-medium">
            {t("projectType")}
          </label>
          <select
            id="projectType"
            {...register("projectType")}
            defaultValue=""
            className={fieldClass(!!errors.projectType)}
          >
            <option value="" disabled>
              {t("projectTypePlaceholder")}
            </option>
            {projectTypeKeys.map((key) => (
              <option key={key} value={key}>
                {t(`projectTypes.${key}`)}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="timeline" className="mb-2 block text-sm font-medium">
            {t("timeline")}
          </label>
          <select
            id="timeline"
            {...register("timeline")}
            defaultValue=""
            className={fieldClass(!!errors.timeline)}
          >
            <option value="" disabled>
              {t("timelinePlaceholder")}
            </option>
            {timelineKeys.map((key) => (
              <option key={key} value={key}>
                {t(`timelines.${key}`)}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="budget" className="mb-2 block text-sm font-medium">
          {t("budget")}
        </label>
        <select
          id="budget"
          {...register("budget")}
          defaultValue=""
          className="w-full rounded-xl border border-card-border bg-card px-4 py-3 text-sm transition-colors focus:border-accent focus:outline-none"
        >
          <option value="">{t("budgetPlaceholder")}</option>
          {budgetKeys.map((key) => (
            <option key={key} value={key}>
              {t(`budgets.${key}`)}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="message" className="mb-2 block text-sm font-medium">
          {t("message")}
        </label>
        <textarea
          id="message"
          rows={5}
          {...register("message")}
          placeholder={t("messagePlaceholder")}
          className={cn(fieldClass(!!errors.message), "resize-none")}
        />
        {errors.message && (
          <p className="mt-1 text-xs text-red-400">{errors.message.message}</p>
        )}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full rounded-xl bg-accent px-6 py-3 text-sm font-semibold text-white transition-all hover:shadow-[0_0_32px_var(--accent-glow)] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
      >
        {isSubmitting ? t("submitting") : t("submit")}
      </button>

      {status === "success" && (
        <p className="rounded-xl border border-green-500/30 bg-green-500/10 px-4 py-3 text-sm text-green-400">
          {t("success")}
        </p>
      )}
      {status === "error" && (
        <p className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-400">
          {t("error")}
        </p>
      )}
    </form>
  );
}
