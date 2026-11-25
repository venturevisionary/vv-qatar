"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Loader2, Plus, Save } from "lucide-react";

import { AdminPageHeader, AdminPanel } from "@/components/admin/admin-ui";
import type {
  DigitalCard,
  DigitalCategory,
  DigitalMarketingContent,
  DigitalStep,
  PricingTier,
} from "@/data/digital-marketing";
import { showError, showSuccess } from "@/lib/sweetalert";

const MAX_TIERS = 4;
const MIN_TIERS = 3;

function fieldClass() {
  return "w-full min-w-0 rounded-xl border border-[#073646]/12 bg-[#f7fbfc] px-3 py-2.5 text-sm outline-none transition focus:border-[#d4af37] focus:bg-white";
}

function labelClass() {
  return "mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#087d8c]";
}

function moveItem<T>(list: T[], index: number, direction: -1 | 1) {
  const next = index + direction;
  if (next < 0 || next >= list.length) return list;
  const copy = list.slice();
  const [item] = copy.splice(index, 1);
  copy.splice(next, 0, item);
  return copy;
}

function RowActions({
  index,
  total,
  onMove,
  onRemove,
  removeDisabled,
}: {
  index: number;
  total: number;
  onMove: (direction: -1 | 1) => void;
  onRemove: () => void;
  removeDisabled?: boolean;
}) {
  return (
    <div className="flex flex-wrap gap-2">
      <button
        type="button"
        disabled={index === 0}
        onClick={() => onMove(-1)}
        className="rounded-full border border-[#073646]/15 px-3 py-1.5 text-xs font-semibold text-[#073646] disabled:opacity-40"
      >
        Move up
      </button>
      <button
        type="button"
        disabled={index === total - 1}
        onClick={() => onMove(1)}
        className="rounded-full border border-[#073646]/15 px-3 py-1.5 text-xs font-semibold text-[#073646] disabled:opacity-40"
      >
        Move down
      </button>
      <button
        type="button"
        disabled={removeDisabled}
        onClick={onRemove}
        className="rounded-full border border-[#9b2c2c]/30 px-3 py-1.5 text-xs font-semibold text-[#9b2c2c] disabled:opacity-40"
      >
        Remove
      </button>
    </div>
  );
}

function newId() {
  return crypto.randomUUID();
}

export function AdminDigitalMarketingClient({
  initial,
  databaseUnavailable,
}: {
  initial: DigitalMarketingContent;
  databaseUnavailable: boolean;
}) {
  const router = useRouter();
  const [content, setContent] = useState(initial);
  const [saving, setSaving] = useState(false);

  function patch(partial: Partial<DigitalMarketingContent>) {
    setContent((prev) => ({ ...prev, ...partial }));
  }

  function updateStep(index: number, partial: Partial<DigitalStep>) {
    patch({
      steps: content.steps.map((step, i) => (i === index ? { ...step, ...partial } : step)),
    });
  }

  function updateCategory(index: number, partial: Partial<DigitalCategory>) {
    patch({
      categories: content.categories.map((category, i) =>
        i === index ? { ...category, ...partial } : category
      ),
    });
  }

  function updateCard(categoryIndex: number, cardIndex: number, partial: Partial<DigitalCard>) {
    const categories = content.categories.map((category, i) => {
      if (i !== categoryIndex) return category;
      return {
        ...category,
        cards: category.cards.map((card, j) =>
          j === cardIndex ? { ...card, ...partial } : card
        ),
      };
    });
    patch({ categories });
  }

  function updateTier(index: number, partial: Partial<PricingTier>) {
    patch({
      tiers: content.tiers.map((tier, i) => (i === index ? { ...tier, ...partial } : tier)),
    });
  }

  function highlightTier(index: number) {
    patch({
      tiers: content.tiers.map((tier, i) => ({ ...tier, highlighted: i === index })),
    });
  }

  async function save() {
    setSaving(true);
    try {
      const res = await fetch("/api/cms/digital-marketing", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(content),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        await showError(data.error || "Could not save Business Launch");
        return;
      }
      if (data.content) setContent(data.content);
      await showSuccess("Business Launch saved.");
      router.refresh();
    } catch {
      await showError("Could not save Business Launch");
    } finally {
      setSaving(false);
    }
  }

  const saveButton = (
    <button
      type="button"
      onClick={() => void save()}
      disabled={saving}
      className="inline-flex items-center gap-2 rounded-full bg-[#073646] px-4 py-2 text-sm font-semibold text-white hover:bg-[#087d8c] disabled:opacity-60"
    >
      {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
      {saving ? "Saving…" : "Save changes"}
    </button>
  );

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="Business Launch"
        description="Hero, the launch sequence, category cards, and the pricing tiers shown on /business-launch."
        actions={saveButton}
      />

      {databaseUnavailable ? (
        <p className="rounded-2xl border border-[#9b2c2c]/25 bg-[#fff6f4] px-4 py-3 text-sm leading-6 text-[#7a2430]">
          The database did not return this page. You are editing the bundled copy. Saving will
          fail until the database accepts the login and the table exists. The
          public page still shows this copy.
        </p>
      ) : null}

      <AdminPanel title="Hero and search" description="Intro on the page, plus the title and description used in search results.">
        <div className="grid gap-4">
          <div>
            <label className={labelClass()}>Hero title</label>
            <textarea
              className={`${fieldClass()} min-h-[88px]`}
              value={content.heroTitle}
              onChange={(event) => patch({ heroTitle: event.target.value })}
            />
          </div>
          <div>
            <label className={labelClass()}>Hero intro</label>
            <textarea
              className={`${fieldClass()} min-h-[120px]`}
              value={content.heroIntro}
              onChange={(event) => patch({ heroIntro: event.target.value })}
            />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className={labelClass()}>Meta title</label>
              <input
                className={fieldClass()}
                value={content.metaTitle}
                onChange={(event) => patch({ metaTitle: event.target.value })}
              />
            </div>
            <div>
              <label className={labelClass()}>Meta description</label>
              <textarea
                className={`${fieldClass()} min-h-[88px]`}
                value={content.metaDescription}
                onChange={(event) => patch({ metaDescription: event.target.value })}
              />
            </div>
          </div>
        </div>
      </AdminPanel>

      <AdminPanel
        title="Launch sequence"
        description="The step-by-step story. Order here is the order on the page."
      >
        <div className="grid gap-4">
          <div>
            <label className={labelClass()}>Story title</label>
            <input
              className={fieldClass()}
              value={content.storyTitle}
              onChange={(event) => patch({ storyTitle: event.target.value })}
            />
          </div>
          <div>
            <label className={labelClass()}>Story lead</label>
            <textarea
              className={`${fieldClass()} min-h-[96px]`}
              value={content.storyLead}
              onChange={(event) => patch({ storyLead: event.target.value })}
            />
          </div>
          {content.steps.map((step, index) => (
            <div key={step.id} className="rounded-2xl border border-[#073646]/10 p-4">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
                <p className="text-sm font-semibold text-[#073646]">Step {index + 1}</p>
                <RowActions
                  index={index}
                  total={content.steps.length}
                  onMove={(direction) =>
                    patch({ steps: moveItem(content.steps, index, direction) })
                  }
                  onRemove={() =>
                    patch({ steps: content.steps.filter((_, i) => i !== index) })
                  }
                  removeDisabled={content.steps.length <= 1}
                />
              </div>
              <div className="grid gap-4">
                <div>
                  <label className={labelClass()}>Title</label>
                  <input
                    className={fieldClass()}
                    value={step.title}
                    onChange={(event) => updateStep(index, { title: event.target.value })}
                  />
                </div>
                <div>
                  <label className={labelClass()}>Short text</label>
                  <textarea
                    className={`${fieldClass()} min-h-[96px]`}
                    value={step.text}
                    onChange={(event) => updateStep(index, { text: event.target.value })}
                  />
                </div>
              </div>
            </div>
          ))}
          <button
            type="button"
            onClick={() =>
              patch({
                steps: [
                  ...content.steps,
                  {
                    id: newId(),
                    title: "New step",
                    text: "What happens at this stage.",
                  },
                ],
              })
            }
            className="inline-flex w-fit items-center gap-2 rounded-full border border-[#073646]/15 px-4 py-2 text-sm font-semibold text-[#073646] hover:border-[#d4af37]"
          >
            <Plus className="h-4 w-4" />
            Add step
          </button>
        </div>
      </AdminPanel>

      <AdminPanel
        title="Categories and cards"
        description="Each category is a section. Each card lists what is included, one item per line."
      >
        <div className="space-y-5">
          {content.categories.map((category, categoryIndex) => (
            <div key={category.id} className="rounded-2xl border border-[#073646]/10 p-4">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <p className="text-sm font-semibold text-[#073646]">
                  Category {categoryIndex + 1}
                </p>
                <RowActions
                  index={categoryIndex}
                  total={content.categories.length}
                  onMove={(direction) =>
                    patch({
                      categories: moveItem(content.categories, categoryIndex, direction),
                    })
                  }
                  onRemove={() =>
                    patch({
                      categories: content.categories.filter((_, i) => i !== categoryIndex),
                    })
                  }
                  removeDisabled={content.categories.length <= 1}
                />
              </div>
              <div className="grid gap-4">
                <div>
                  <label className={labelClass()}>Title</label>
                  <input
                    className={fieldClass()}
                    value={category.title}
                    onChange={(event) =>
                      updateCategory(categoryIndex, { title: event.target.value })
                    }
                  />
                </div>
                <div>
                  <label className={labelClass()}>Description</label>
                  <textarea
                    className={`${fieldClass()} min-h-[80px]`}
                    value={category.description}
                    onChange={(event) =>
                      updateCategory(categoryIndex, { description: event.target.value })
                    }
                  />
                </div>
              </div>

              <div className="mt-4 space-y-3">
                {category.cards.map((card, cardIndex) => (
                  <div key={card.id} className="rounded-xl bg-[#f7fbfc] p-4">
                    <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
                      <p className="text-sm font-semibold text-[#073646]">
                        Card {cardIndex + 1}
                      </p>
                      <RowActions
                        index={cardIndex}
                        total={category.cards.length}
                        onMove={(direction) => {
                          const cards = moveItem(category.cards, cardIndex, direction);
                          updateCategory(categoryIndex, { cards });
                        }}
                        onRemove={() =>
                          updateCategory(categoryIndex, {
                            cards: category.cards.filter((_, i) => i !== cardIndex),
                          })
                        }
                        removeDisabled={category.cards.length <= 1}
                      />
                    </div>
                    <div className="grid gap-4">
                      <div>
                        <label className={labelClass()}>Title</label>
                        <input
                          className={fieldClass()}
                          value={card.title}
                          onChange={(event) =>
                            updateCard(categoryIndex, cardIndex, { title: event.target.value })
                          }
                        />
                      </div>
                      <div>
                        <label className={labelClass()}>Summary</label>
                        <textarea
                          className={`${fieldClass()} min-h-[80px]`}
                          value={card.summary}
                          onChange={(event) =>
                            updateCard(categoryIndex, cardIndex, {
                              summary: event.target.value,
                            })
                          }
                        />
                      </div>
                      <div>
                        <label className={labelClass()}>What is included</label>
                        <textarea
                          className={`${fieldClass()} min-h-[120px]`}
                          value={card.included.join("\n")}
                          onChange={(event) =>
                            updateCard(categoryIndex, cardIndex, {
                              included: event.target.value.split("\n"),
                            })
                          }
                        />
                      </div>
                    </div>
                  </div>
                ))}
                <button
                  type="button"
                  onClick={() =>
                    updateCategory(categoryIndex, {
                      cards: [
                        ...category.cards,
                        {
                          id: newId(),
                          title: "New card",
                          summary: "What the client receives.",
                          included: ["Included item"],
                        },
                      ],
                    })
                  }
                  className="inline-flex items-center gap-2 rounded-full border border-[#073646]/15 px-3 py-1.5 text-xs font-semibold text-[#073646] hover:border-[#d4af37]"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Add card
                </button>
              </div>
            </div>
          ))}
          <button
            type="button"
            onClick={() =>
              patch({
                categories: [
                  ...content.categories,
                  {
                    id: newId(),
                    title: "New category",
                    description: "What this stage covers.",
                    cards: [
                      {
                        id: newId(),
                        title: "New card",
                        summary: "What the client receives.",
                        included: ["Included item"],
                      },
                    ],
                  },
                ],
              })
            }
            className="inline-flex w-fit items-center gap-2 rounded-full border border-[#073646]/15 px-4 py-2 text-sm font-semibold text-[#073646] hover:border-[#d4af37]"
          >
            <Plus className="h-4 w-4" />
            Add category
          </button>
        </div>
      </AdminPanel>

      <AdminPanel
        title="Pricing tiers"
        description="Keep 3 or 4 tiers. Mark one as the tier you want called out on the page."
      >
        <div className="grid gap-4">
          <div>
            <label className={labelClass()}>Pricing title</label>
            <input
              className={fieldClass()}
              value={content.pricingTitle}
              onChange={(event) => patch({ pricingTitle: event.target.value })}
            />
          </div>
          <div>
            <label className={labelClass()}>Pricing lead</label>
            <textarea
              className={`${fieldClass()} min-h-[96px]`}
              value={content.pricingLead}
              onChange={(event) => patch({ pricingLead: event.target.value })}
            />
          </div>
          <p className="text-sm text-slate-600">
            {content.tiers.length} of {MAX_TIERS} tiers. Minimum {MIN_TIERS}.
          </p>
          {content.tiers.map((tier, index) => (
            <div key={tier.id} className="rounded-2xl border border-[#073646]/10 p-4">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
                <label className="inline-flex items-center gap-2 text-sm font-semibold text-[#073646]">
                  <input
                    type="radio"
                    name="highlighted-tier"
                    checked={tier.highlighted}
                    onChange={() => highlightTier(index)}
                  />
                  Highlighted tier
                </label>
                <RowActions
                  index={index}
                  total={content.tiers.length}
                  onMove={(direction) =>
                    patch({ tiers: moveItem(content.tiers, index, direction) })
                  }
                  onRemove={() =>
                    patch({ tiers: content.tiers.filter((_, i) => i !== index) })
                  }
                  removeDisabled={content.tiers.length <= MIN_TIERS}
                />
              </div>
              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label className={labelClass()}>Name</label>
                  <input
                    className={fieldClass()}
                    value={tier.name}
                    onChange={(event) => updateTier(index, { name: event.target.value })}
                  />
                </div>
                <div>
                  <label className={labelClass()}>Price</label>
                  <input
                    className={fieldClass()}
                    value={tier.price}
                    onChange={(event) => updateTier(index, { price: event.target.value })}
                  />
                </div>
                <div>
                  <label className={labelClass()}>Period</label>
                  <input
                    className={fieldClass()}
                    value={tier.period}
                    onChange={(event) => updateTier(index, { period: event.target.value })}
                  />
                </div>
              </div>
              <div className="mt-4">
                <label className={labelClass()}>Features, one per line</label>
                <textarea
                  className={`${fieldClass()} min-h-[120px]`}
                  value={tier.features.join("\n")}
                  onChange={(event) =>
                    updateTier(index, { features: event.target.value.split("\n") })
                  }
                />
              </div>
            </div>
          ))}
          <button
            type="button"
            disabled={content.tiers.length >= MAX_TIERS}
            onClick={() =>
              patch({
                tiers: [
                  ...content.tiers,
                  {
                    id: newId(),
                    name: "New tier",
                    price: "QAR 0",
                    period: "per project",
                    features: ["What this tier includes"],
                    highlighted: false,
                  },
                ],
              })
            }
            className="inline-flex w-fit items-center gap-2 rounded-full border border-[#073646]/15 px-4 py-2 text-sm font-semibold text-[#073646] hover:border-[#d4af37] disabled:opacity-40"
          >
            <Plus className="h-4 w-4" />
            Add tier
          </button>
        </div>
      </AdminPanel>

      <div className="flex justify-end">{saveButton}</div>
    </div>
  );
}
