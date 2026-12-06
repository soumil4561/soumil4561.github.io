"use client";

import { useState, type ReactNode } from "react";

import { formatRange } from "@/lib/timeline";

const DEFAULT_PREVIEW_CHARS = 350;

type SecondarySection = {
  label: string;
  text: string;
};

type TimelineEntryCardProps = {
  title: string;
  subtitle: string;
  startDate: string;
  endDate: string | null;
  meta?: string;
  description?: string[];
  secondarySection?: SecondarySection;
  previewCharLimit?: number;
  children?: ReactNode;
};

function truncateAtWord(text: string, maxChars: number): string {
  if (text.length <= maxChars) return text;
  const sliced = text.slice(0, maxChars);
  const lastSpace = sliced.lastIndexOf(" ");

  return (lastSpace > 0 ? sliced.slice(0, lastSpace) : sliced).trimEnd();
}

function getPreviewItems(
  items: string[],
  maxChars: number,
): { visible: string[]; truncated: boolean; usedChars: number } {
  let remaining = maxChars;
  let usedChars = 0;
  const visible: string[] = [];

  for (let i = 0; i < items.length; i++) {
    const item = items[i];

    if (item.length <= remaining) {
      visible.push(item);
      remaining -= item.length;
      usedChars += item.length;
    } else {
      if (i === 0 || remaining >= 40) {
        const snippet = truncateAtWord(item, remaining);

        visible.push(snippet);
        usedChars += snippet.length;
      }

      return { visible, truncated: true, usedChars };
    }
  }

  return { visible, truncated: false, usedChars };
}

function ToggleButton({
  expanded,
  onToggle,
  prefixEllipsis,
}: {
  expanded: boolean;
  onToggle: () => void;
  prefixEllipsis?: boolean;
}) {
  return (
    <>
      {!expanded && prefixEllipsis && "... "}
      <button
        aria-expanded={expanded}
        className="inline font-heading text-sm uppercase tracking-wider text-text-semi-muted hover:text-text underline underline-offset-4 cursor-pointer transition-colors ml-1"
        type="button"
        onClick={onToggle}
      >
        {expanded ? "Show less" : "Show more"}
      </button>
    </>
  );
}

function DescriptionBody({
  items,
  inlineToggle,
}: {
  items: string[];
  inlineToggle?: ReactNode;
}) {
  if (items.length === 0) return null;

  if (items.length === 1) {
    return (
      <p className="font-content font-light pt-1 leading-7">
        {items[0]}
        {inlineToggle}
      </p>
    );
  }

  return (
    <ul className="font-content font-light pt-1 leading-7 list-disc pl-5 space-y-1.5">
      {items.map((point, index) => (
        <li key={index}>
          {point}
          {index === items.length - 1 ? inlineToggle : null}
        </li>
      ))}
    </ul>
  );
}

/** Shared layout for every card on the timeline. */
function TimelineEntryCard(props: TimelineEntryCardProps) {
  const [expanded, setExpanded] = useState(false);
  const charLimit = props.previewCharLimit ?? DEFAULT_PREVIEW_CHARS;
  const description = props.description ?? [];

  const descPreview = getPreviewItems(description, charLimit);
  const visibleDescription = expanded ? description : descPreview.visible;

  const remainingChars = Math.max(0, charLimit - descPreview.usedChars);
  const secondary = props.secondarySection;
  const secondaryTruncated = secondary
    ? descPreview.truncated || secondary.text.length > remainingChars
    : false;
  const showSecondary = Boolean(
    secondary && (expanded || !descPreview.truncated || remainingChars >= 40),
  );
  const visibleSecondaryText =
    secondary && !expanded
      ? truncateAtWord(secondary.text, remainingChars)
      : secondary?.text;

  const isTruncated = descPreview.truncated || secondaryTruncated;
  const toggleOnSecondary = Boolean(showSecondary && visibleSecondaryText);

  return (
    <div>
      <div className="border-border border-1 bg-background-secondary rounded-xs tracking-wider uppercase px-2 py-1 font-heading text-sm w-fit md:ml-auto">
        {formatRange(props.startDate, props.endDate)}
      </div>
      <div className="flex flex-col my-4 lg:mb-2 lg:mt-0">
        <div className="font-content text-base uppercase font-medium tracking-widest text-text-muted">
          {props.subtitle}
        </div>
        <div className="font-heading uppercase text-3xl font-normal">
          {props.title}
        </div>
        {props.meta && (
          <div className="font-heading text-sm uppercase tracking-wider text-text-semi-muted mt-1">
            {props.meta}
          </div>
        )}
      </div>
      {visibleDescription.length > 0 && (
        <DescriptionBody
          inlineToggle={
            isTruncated && !toggleOnSecondary ? (
              <ToggleButton
                expanded={expanded}
                prefixEllipsis={descPreview.truncated}
                onToggle={() => setExpanded((prev) => !prev)}
              />
            ) : undefined
          }
          items={visibleDescription}
        />
      )}
      {showSecondary && visibleSecondaryText && secondary && (
        <div className="pt-2">
          <div className="font-content text-sm uppercase font-medium tracking-widest text-text-muted">
            {secondary.label}
          </div>
          <p className="font-content font-light pt-1 leading-7">
            {visibleSecondaryText}
            {isTruncated && (
              <ToggleButton
                expanded={expanded}
                prefixEllipsis={secondaryTruncated}
                onToggle={() => setExpanded((prev) => !prev)}
              />
            )}
          </p>
        </div>
      )}
      {props.children}
    </div>
  );
}

export function ExperienceCard(props: {
  title: string;
  subtitle: string;
  startDate: string;
  endDate: string | null;
  location?: string;
  description: string[];
}) {
  return <TimelineEntryCard {...props} meta={props.location} />;
}

export function EducationCard(props: {
  degree: string;
  major: string;
  institution: string;
  startDate: string;
  endDate: string | null;
  cgpa?: string;
  coursework?: string[];
  description?: string[];
}) {
  return (
    <TimelineEntryCard
      description={props.description}
      endDate={props.endDate}
      meta={props.cgpa ? `CGPA: ${props.cgpa} / 10` : undefined}
      secondarySection={
        props.coursework && props.coursework.length > 0
          ? {
              label: "Relevant Coursework",
              text: props.coursework.join(", "),
            }
          : undefined
      }
      startDate={props.startDate}
      subtitle={props.institution}
      title={`${props.degree} in ${props.major}`}
    />
  );
}
