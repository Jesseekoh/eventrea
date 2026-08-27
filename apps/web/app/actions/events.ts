'use server';

import { EventCategory, EventStatus } from '@eventrea/prisma';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

export type CreateEventActionState = {
  error?: string;
};

const categoryAliases: Record<string, EventCategory> = {
  conference: EventCategory.CONFERENCE,
  workshop: EventCategory.WORKSHOP,
  meetup: EventCategory.MEETUP,
  concert: EventCategory.CONCERT,
  music: EventCategory.CONCERT,
  sports: EventCategory.SPORTS,
  festival: EventCategory.FESTIVAL,
  networking: EventCategory.NETWORKING,
  tech: EventCategory.CONFERENCE,
  technology: EventCategory.CONFERENCE,
  other: EventCategory.OTHER,
};

const visibilityToStatus: Record<string, EventStatus> = {
  public: EventStatus.PUBLISHED,
  private: EventStatus.DRAFT,
  inviteOnly: EventStatus.DRAFT,
};

function normalizeCategory(value: string): EventCategory {
  const normalizedValue = value.trim().toLowerCase();

  if (!normalizedValue) {
    return EventCategory.OTHER;
  }

  return categoryAliases[normalizedValue] ?? EventCategory.OTHER;
}

function getTimeZoneOffset(date: Date, timeZone: string): number {
  const formattedDate = new Intl.DateTimeFormat('en-US', {
    timeZone,
    hour12: false,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  }).formatToParts(date);

  const parts = Object.fromEntries(
    formattedDate.map((part) => [part.type, part.value]),
  ) as Record<string, string>;

  const utcTime = Date.UTC(
    Number(parts.year),
    Number(parts.month) - 1,
    Number(parts.day),
    Number(parts.hour),
    Number(parts.minute),
    Number(parts.second),
  );

  return utcTime - date.getTime();
}

function buildDateTimeIso(
  dateValue: string,
  timeValue: string,
  timeZone: string,
): string {
  const [year, month, day] = dateValue.split('-').map(Number);
  const [hours, minutes] = timeValue.split(':').map(Number);
  const utcGuess = new Date(Date.UTC(year, month - 1, day, hours, minutes, 0));
  const offset = getTimeZoneOffset(utcGuess, timeZone);

  return new Date(utcGuess.getTime() - offset).toISOString();
}

async function buildCookieHeader() {
  return (await cookies())
    .getAll()
    .map((cookie) => `${cookie.name}=${cookie.value}`)
    .join('; ');
}

export async function createEventAction(
  _prevState: CreateEventActionState,
  formData: FormData,
): Promise<CreateEventActionState> {
  const title = String(formData.get('title') ?? '').trim();
  const description = String(formData.get('description') ?? '').trim();
  const startDate = String(formData.get('startDate') ?? '').trim();
  const startTime = String(formData.get('startTime') ?? '').trim();
  const endDate = String(formData.get('endDate') ?? '').trim();
  const endTime = String(formData.get('endTime') ?? '').trim();
  const timezone = String(formData.get('timezone') ?? 'UTC').trim() || 'UTC';
  const venue = String(formData.get('venue') ?? '').trim();
  const category = normalizeCategory(String(formData.get('category') ?? ''));
  const visibility = String(formData.get('visibility') ?? 'public');
  const priceValue = String(formData.get('price') ?? '').trim();
  const capacityValue = String(formData.get('capacity') ?? '').trim();
  const coverImage = String(formData.get('coverImage') ?? '').trim();

  if (
    !title ||
    !description ||
    !startDate ||
    !startTime ||
    !endDate ||
    !endTime
  ) {
    return { error: 'Title, description, and event times are required.' };
  }

  const parsedPrice = Number.parseFloat(priceValue);
  const price = Number.isFinite(parsedPrice)
    ? Math.max(0, Math.round(parsedPrice))
    : 0;
  const parsedCapacity = Number.parseInt(capacityValue, 10);

  const payload = {
    title,
    description,
    category,
    status: visibilityToStatus[visibility] ?? EventStatus.DRAFT,
    startDate: buildDateTimeIso(startDate, startTime, timezone),
    endDate: buildDateTimeIso(endDate, endTime, timezone),
    venue: venue || undefined,
    price,
    capacity: Number.isFinite(parsedCapacity) ? parsedCapacity : undefined,
    currency: 'NGN',
    isFree: price === 0,
    coverImage: coverImage || undefined,
    isOnline: false,
  };

  try {
    const response = await fetch(`${process.env.BACKEND_URL}/events`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Cookie: await buildCookieHeader(),
      },
      body: JSON.stringify(payload),
    });

    console.log(response);

    if (!response.ok) {
      const errorBody = await response.json().catch(() => null);
      return {
        error:
          errorBody?.message ||
          errorBody?.error ||
          'Unable to create the event right now.',
      };
    }

    const createdEvent = await response.json();
    redirect(createdEvent?.slug ? `/events/${createdEvent.slug}` : '/home');
  } catch (error) {
    console.error('Create event error:', error);
    return { error: 'An unexpected error occurred while creating the event.' };
  }

  return {};
}
