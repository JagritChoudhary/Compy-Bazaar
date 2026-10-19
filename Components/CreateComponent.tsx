"use client";

import { draftSchema } from "@/lib/component_validation/validation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import z from "zod";

const componentSchema = draftSchema.omit({ tags: true }).extend({
  tags: z.string().optional(),
});

type FormValues = z.infer<typeof componentSchema>;

type Props = {
  productId?: string;
  defaults?: Partial<FormValues>;
};

export const CreateComponent = ({ productId, defaults }: Props) => {
  const router = useRouter();
  const [publishAfterSave, setPublishAfterSave] = useState(false);

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(componentSchema),
    defaultValues: {
      title: "",
      description: "",
      price: 0,
      tags: "",
      ...defaults,
    },
  });

  async function onSubmit(values: FormValues) {
    const body = {
      ...values,
      tags: values.tags
        ? values.tags.split(",").map((t) => t.trim()).filter(Boolean)
        : [],
    };

    const res = await fetch(
      productId
        ? `/api/creator/components/${productId}`
        : "/api/creator/components",
      {
        method: productId ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      }
    );

    const saved = await res.json().catch(() => ({}));

    if (!res.ok) {
      setError("root", {
        message: saved.message ?? "Could not save",
      });
      return;
    }

    if (publishAfterSave) {
      const id = productId ?? saved.id;

      const pub = await fetch(
        `/api/creator/components/${id}/publish`,
        { method: "PATCH" }
      );

      if (!pub.ok) {
        const data = await pub.json().catch(() => ({}));

        setError("root", {
          message: data.message ?? "Saved, but cannot publish yet",
        });
        return;
      }
    }

    router.push("/dashboard/creator/components");
    router.refresh();
  }

  const emptyToUndefined = (v: unknown) =>
    v === "" ? undefined : v;

  return (
    <form
      onSubmit={handleSubmit(
        onSubmit,
        (errs) => console.log("Validation errors", errs)
      )}
      className="space-y-4 max-w-xl"
    >
      <div>
        <input
          {...register("title")}
          placeholder="Title"
          className="w-full border rounded p-2"
        />
        <p className="text-sm text-red-500">
          {errors.title?.message}
        </p>
      </div>

      <select
        {...register("type", { setValueAs: emptyToUndefined })}
        className="w-full border rounded p-2"
      >
        <option value="">Select type</option>
        <option value="COMPONENT">Component</option>
        <option value="CODE_SNIPPET">Code snippet</option>
        <option value="LOGO">Logo</option>
      </select>

      <textarea
        {...register("description", { setValueAs: emptyToUndefined })}
        placeholder="Description"
        className="w-full border rounded p-2"
      />

      <input
        type="number"
        {...register("price", { valueAsNumber: true })}
        placeholder="Price (paise/cents)"
        className="w-full border rounded p-2"
      />
      <p className="text-sm text-red-500">
        {errors.price?.message}
      </p>

      <input
        {...register("tags")}
        placeholder="Tags, comma separated"
        className="w-full border rounded p-2"
      />

      <input
        {...register("image", { setValueAs: emptyToUndefined })}
        placeholder="Image URL"
        className="w-full border rounded p-2"
      />
      <p className="text-sm text-red-500">
        {errors.image?.message}
      </p>

      <input
        {...register("fileUrl", { setValueAs: emptyToUndefined })}
        placeholder="File URL"
        className="w-full border rounded p-2"
      />
      <p className="text-sm text-red-500">
        {errors.fileUrl?.message}
      </p>

      <p className="text-sm text-red-500">
        {errors.root?.message}
      </p>

      <div className="flex gap-3">
        <button
          type="submit"
          disabled={isSubmitting}
          onClick={() => setPublishAfterSave(false)}
          className="rounded border px-4 py-2 disabled:opacity-50"
        >
          Save draft
        </button>

        <button
          type="submit"
          disabled={isSubmitting}
          onClick={() => setPublishAfterSave(true)}
          className="rounded bg-green-600 text-white px-4 py-2 disabled:opacity-50"
        >
          {isSubmitting ? "Saving..." : "Save & publish"}
        </button>
      </div>
    </form>
  );
};