"use client";

import { ClipboardPlus, Eye } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

import { CategoryBadge } from "@/src/components/CategoryBadge";
import { VerificationBadge } from "@/src/components/VerificationBadge";
import { WarningBox } from "@/src/components/WarningBox";
import {
  LOCATION_CATEGORIES,
  LOCATION_CATEGORY_LABELS,
  type LocationCategory,
} from "@/src/lib/constants";
import { getSupabaseClient } from "@/src/lib/supabase";
import type { LocationInsert } from "@/src/types/database";

const inputClass =
  "mt-2 min-h-11 w-full rounded-md border border-stone-300 bg-white px-3 py-2 text-sm text-stone-950 shadow-sm placeholder:text-stone-400 focus:border-amber-700";

const labelClass = "text-sm font-medium text-stone-800";

type ReportFormState = {
  title: string;
  category: LocationCategory | "";
  city: string;
  department: string;
  description: string;
  address: string;
  contact: string;
  schedule: string;
  receives: string;
  needs: string;
  source: string;
  notes: string;
};

type SubmissionStatus = "idle" | "loading" | "success" | "error";

const initialFormState: ReportFormState = {
  title: "",
  category: "",
  city: "",
  department: "",
  description: "",
  address: "",
  contact: "",
  schedule: "",
  receives: "",
  needs: "",
  source: "",
  notes: "",
};

function splitList(value: string) {
  return value
    .split(/[\n,]+/)
    .map((item) => item.trim())
    .filter(Boolean);
}

function fallback(value: string, label = "No indicado") {
  return value.trim() || label;
}

function validateReport(formState: ReportFormState) {
  const hasMinimumFields =
    formState.title.trim() &&
    formState.category &&
    formState.city.trim() &&
    formState.department.trim() &&
    (formState.description.trim() || formState.address.trim());

  if (!hasMinimumFields) {
    return "Completa los campos minimos: nombre, categoria, ciudad, departamento y descripcion o direccion.";
  }

  const allText = Object.values(formState).join(" ");

  if (/(desaparecid|foto|fotografia|imagen)/i.test(allText)) {
    return "No incluyas reportes de desaparecidos, fotos, imagenes ni datos personales sensibles de victimas.";
  }

  return null;
}

function buildDescription(formState: ReportFormState, receives: string[]) {
  const sections = [
    formState.description.trim(),
    receives.length > 0 ? `Recibe: ${receives.join(", ")}` : "",
    formState.source.trim() ? `Fuente: ${formState.source.trim()}` : "",
    formState.notes.trim() ? `Notas: ${formState.notes.trim()}` : "",
  ].filter(Boolean);

  return sections.length > 0 ? sections.join("\n\n") : null;
}

export default function ReportPage() {
  const [formState, setFormState] = useState<ReportFormState>(initialFormState);
  const [showPreview, setShowPreview] = useState(false);
  const [validationMessage, setValidationMessage] = useState<string | null>(
    null,
  );
  const [submissionStatus, setSubmissionStatus] =
    useState<SubmissionStatus>("idle");
  const [submissionMessage, setSubmissionMessage] = useState<string | null>(
    null,
  );
  const [submittedLocationId, setSubmittedLocationId] = useState<string | null>(
    null,
  );

  const updateField = <Field extends keyof ReportFormState>(
    field: Field,
    value: ReportFormState[Field],
  ) => {
    setFormState((current) => ({ ...current, [field]: value }));
    setSubmissionStatus("idle");
    setSubmissionMessage(null);
    setSubmittedLocationId(null);
  };

  const handlePreview = () => {
    const message = validateReport(formState);

    if (message) {
      setShowPreview(false);
      setValidationMessage(message);
      return;
    }

    setValidationMessage(null);
    setShowPreview(true);
  };

  const receives = splitList(formState.receives);
  const needs = splitList(formState.needs);

  const handleSubmitReport = async () => {
    const message = validateReport(formState);

    if (message) {
      setValidationMessage(message);
      setSubmissionStatus("error");
      setSubmissionMessage(message);
      return;
    }

    if (!formState.category) {
      return;
    }

    setSubmissionStatus("loading");
    setSubmissionMessage("Enviando reporte comunitario...");

    let supabase;

    try {
      supabase = getSupabaseClient();
    } catch (error) {
      setSubmissionStatus("error");
      setSubmissionMessage(
        error instanceof Error
          ? error.message
          : "No se pudo inicializar el cliente de Supabase.",
      );
      return;
    }

    const locationPayload: LocationInsert = {
      title: formState.title.trim(),
      category: formState.category,
      verification_status: "no_verificado",
      source_kind: "comunitario",
      description: buildDescription(formState, receives),
      address_text:
        formState.address.trim() ||
        "Sin direccion exacta; revisar descripcion comunitaria.",
      department: formState.department.trim(),
      municipality: formState.city.trim(),
      schedule: formState.schedule.trim() || null,
      needs,
      public_contact: formState.contact.trim() || null,
      confirmation_count: 0,
      last_confirmed_at: null,
      closed_at: null,
    };

    const { data, error } = await supabase
      .from("locations")
      .insert(locationPayload)
      .select("id")
      .single();

    if (error) {
      setSubmissionStatus("error");
      setSubmissionMessage(`No se pudo enviar el reporte. ${error.message}`);
      return;
    }

    setSubmissionStatus("success");
    setSubmissionMessage(
      "Reporte comunitario enviado. Queda como no_verificado hasta recibir confirmaciones.",
    );
    setSubmittedLocationId(data.id);
  };

  const handleClearForm = () => {
    setFormState(initialFormState);
    setShowPreview(false);
    setValidationMessage(null);
    setSubmissionStatus("idle");
    setSubmissionMessage(null);
    setSubmittedLocationId(null);
  };

  return (
    <main className="mx-auto w-full max-w-4xl px-4 py-6 sm:px-6 lg:px-8">
      <section className="mb-5">
        <p className="text-sm font-semibold uppercase tracking-wide text-amber-700">
          Reporte comunitario
        </p>
        <div className="mt-2 flex items-center gap-3">
          <ClipboardPlus className="h-6 w-6 text-emerald-700" aria-hidden="true" />
          <h1 className="text-2xl font-semibold text-stone-950">
            Reportar punto de ayuda
          </h1>
        </div>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-stone-600">
          Completa el formulario, revisa la vista previa y envia el reporte a
          Supabase como informacion comunitaria no verificada. Evita fotos,
          desaparecidos y datos personales sensibles.
        </p>
      </section>

      <WarningBox title="Reglas antes de reportar">
        No incluyas personas desaparecidas, fotos ni datos personales sensibles
        de victimas. Todo punto comunitario nace como no_verificado.
      </WarningBox>

      <form
        className="mt-5 rounded-lg border border-stone-200 bg-white p-4 shadow-sm sm:p-6"
        onSubmit={(event) => event.preventDefault()}
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <label className={labelClass}>
            Nombre del punto
            <input
              className={inputClass}
              name="title"
              onChange={(event) => updateField("title", event.target.value)}
              placeholder="Ej. Acopio barrio La Esperanza"
              type="text"
              value={formState.title}
            />
          </label>

          <label className={labelClass}>
            Categoria
            <select
              className={inputClass}
              name="category"
              onChange={(event) =>
                updateField("category", event.target.value as LocationCategory)
              }
              value={formState.category}
            >
              <option value="" disabled>
                Selecciona una categoria
              </option>
              {LOCATION_CATEGORIES.map((category) => (
                <option key={category} value={category}>
                  {LOCATION_CATEGORY_LABELS[category]}
                </option>
              ))}
            </select>
          </label>

          <label className={labelClass}>
            Ciudad
            <input
              className={inputClass}
              name="municipality"
              onChange={(event) => updateField("city", event.target.value)}
              placeholder="Ej. Bogota"
              type="text"
              value={formState.city}
            />
          </label>

          <label className={labelClass}>
            Departamento
            <input
              className={inputClass}
              name="department"
              onChange={(event) => updateField("department", event.target.value)}
              placeholder="Ej. Cundinamarca"
              type="text"
              value={formState.department}
            />
          </label>

          <label className={`${labelClass} sm:col-span-2`}>
            Descripcion breve
            <textarea
              className={`${inputClass} min-h-24 resize-y`}
              name="description"
              onChange={(event) =>
                updateField("description", event.target.value)
              }
              placeholder="Describe el punto sin incluir datos personales sensibles"
              value={formState.description}
            />
          </label>

          <label className={`${labelClass} sm:col-span-2`}>
            Direccion
            <input
              className={inputClass}
              name="address"
              onChange={(event) => updateField("address", event.target.value)}
              placeholder="Direccion publica o referencia del lugar"
              type="text"
              value={formState.address}
            />
          </label>

          <label className={labelClass}>
            Contacto
            <input
              className={inputClass}
              name="contact"
              onChange={(event) => updateField("contact", event.target.value)}
              placeholder="Canal publico del punto"
              type="text"
              value={formState.contact}
            />
          </label>

          <label className={labelClass}>
            Horario
            <input
              className={inputClass}
              name="schedule"
              onChange={(event) => updateField("schedule", event.target.value)}
              placeholder="Ej. 8:00 a.m. - 6:00 p.m."
              type="text"
              value={formState.schedule}
            />
          </label>

          <label className={`${labelClass} sm:col-span-2`}>
            Que recibe
            <textarea
              className={`${inputClass} min-h-24 resize-y`}
              name="receives"
              onChange={(event) => updateField("receives", event.target.value)}
              placeholder="Agua, alimentos no perecederos, frazadas, botiquines..."
              value={formState.receives}
            />
          </label>

          <label className={`${labelClass} sm:col-span-2`}>
            Que necesita
            <textarea
              className={`${inputClass} min-h-24 resize-y`}
              name="needs"
              onChange={(event) => updateField("needs", event.target.value)}
              placeholder="Describe necesidades urgentes por zona o punto"
              value={formState.needs}
            />
          </label>

          <label className={`${labelClass} sm:col-span-2`}>
            Fuente
            <input
              className={inputClass}
              name="source"
              onChange={(event) => updateField("source", event.target.value)}
              placeholder="Junta, entidad, enlace publico o confirmacion comunitaria"
              type="text"
              value={formState.source}
            />
          </label>

          <label className={`${labelClass} sm:col-span-2`}>
            Notas
            <textarea
              className={`${inputClass} min-h-28 resize-y`}
              name="notes"
              onChange={(event) => updateField("notes", event.target.value)}
              placeholder="Informacion adicional no sensible"
              value={formState.notes}
            />
          </label>
        </div>

        <div className="mt-5 flex flex-col gap-3 border-t border-stone-200 pt-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-stone-600">
            Primero revisa la vista previa. El envio queda como no_verificado.
          </p>
          <button
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-stone-950 px-4 py-2 text-sm font-semibold text-white transition hover:bg-stone-800"
            onClick={handlePreview}
            type="button"
          >
            <Eye className="h-4 w-4" aria-hidden="true" />
            Vista previa del reporte
          </button>
        </div>

        {validationMessage ? (
          <p
            className="mt-4 rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm font-medium text-red-800"
            role="alert"
          >
            {validationMessage}
          </p>
        ) : null}

        {submissionMessage ? (
          <p
            className={`mt-4 rounded-md border px-3 py-2 text-sm font-medium ${
              submissionStatus === "success"
                ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                : submissionStatus === "error"
                  ? "border-red-200 bg-red-50 text-red-800"
                  : "border-stone-200 bg-stone-50 text-stone-700"
            }`}
            role={submissionStatus === "error" ? "alert" : "status"}
          >
            {submissionMessage}
          </p>
        ) : null}
      </form>

      {showPreview ? (
        <section className="mt-5 rounded-lg border border-stone-200 bg-white p-4 shadow-sm sm:p-6">
          <div className="flex flex-col gap-3 border-b border-stone-200 pb-4 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-emerald-700">
                Vista previa local
              </p>
              <h2 className="mt-1 text-xl font-semibold text-stone-950">
                {formState.title}
              </h2>
              <p className="mt-1 text-sm text-stone-600">
                {formState.city}, {formState.department}
              </p>
            </div>
            <VerificationBadge status="no_verificado" />
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {formState.category ? (
              <CategoryBadge category={formState.category} />
            ) : null}
          </div>

          <dl className="mt-4 grid gap-4 text-sm sm:grid-cols-2">
            <div>
              <dt className="font-semibold text-stone-800">Direccion</dt>
              <dd className="mt-1 leading-6 text-stone-600">
                {fallback(formState.address, "Sin direccion especifica")}
              </dd>
            </div>
            <div>
              <dt className="font-semibold text-stone-800">Contacto</dt>
              <dd className="mt-1 leading-6 text-stone-600">
                {fallback(formState.contact)}
              </dd>
            </div>
            <div>
              <dt className="font-semibold text-stone-800">Horario</dt>
              <dd className="mt-1 leading-6 text-stone-600">
                {fallback(formState.schedule)}
              </dd>
            </div>
            <div>
              <dt className="font-semibold text-stone-800">Fuente</dt>
              <dd className="mt-1 leading-6 text-stone-600">
                {fallback(formState.source, "Reporte comunitario")}
              </dd>
            </div>
            <div>
              <dt className="font-semibold text-stone-800">Que recibe</dt>
              <dd className="mt-1 leading-6 text-stone-600">
                {receives.length > 0 ? receives.join(", ") : "No indicado"}
              </dd>
            </div>
            <div>
              <dt className="font-semibold text-stone-800">Que necesita</dt>
              <dd className="mt-1 leading-6 text-stone-600">
                {needs.length > 0 ? needs.join(", ") : "No indicado"}
              </dd>
            </div>
          </dl>

          {formState.description.trim() || formState.notes.trim() ? (
            <div className="mt-4 rounded-md border border-stone-200 bg-stone-50 p-3 text-sm leading-6 text-stone-700">
              {formState.description.trim() ? (
                <p>{formState.description.trim()}</p>
              ) : null}
              {formState.notes.trim() ? (
                <p className="mt-2 text-stone-600">
                  Notas: {formState.notes.trim()}
                </p>
              ) : null}
            </div>
          ) : null}

          <div className="mt-5 flex flex-col gap-3 border-t border-stone-200 pt-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-stone-600">
              Al enviar, el punto nace como comunitario activo y no_verificado.
            </p>
            <div className="flex flex-col gap-2 sm:flex-row">
              {submissionStatus === "success" ? (
                <Link
                  className="inline-flex min-h-11 items-center justify-center rounded-md border border-stone-300 px-4 py-2 text-sm font-semibold text-stone-900 transition hover:bg-stone-100"
                  href="/mapa"
                >
                  Ir a mapa
                </Link>
              ) : null}
              {submissionStatus === "success" ? (
                <button
                  className="inline-flex min-h-11 items-center justify-center rounded-md border border-stone-300 px-4 py-2 text-sm font-semibold text-stone-900 transition hover:bg-stone-100"
                  onClick={handleClearForm}
                  type="button"
                >
                  Nuevo reporte
                </button>
              ) : (
                <button
                  className="inline-flex min-h-11 items-center justify-center rounded-md bg-emerald-700 px-4 py-2 text-sm font-semibold text-white transition hover:bg-emerald-800 disabled:cursor-not-allowed disabled:bg-stone-400"
                  disabled={submissionStatus === "loading"}
                  onClick={handleSubmitReport}
                  type="button"
                >
                  {submissionStatus === "loading"
                    ? "Enviando..."
                    : "Enviar reporte comunitario"}
                </button>
              )}
            </div>
          </div>

          {submittedLocationId ? (
            <p className="mt-3 text-xs text-stone-500">
              ID del reporte: {submittedLocationId}
            </p>
          ) : null}
        </section>
      ) : null}
    </main>
  );
}
