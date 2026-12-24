"use client";

import { useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { keepPreviousData, useQuery } from "@tanstack/react-query";
import {
  ChevronLeft,
  ChevronRight,
  FilterX,
  Search,
  SearchX,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  NativeSelect,
  NativeSelectOption,
} from "@/components/ui/native-select";
import { LoadingCards } from "@/components/design/loading-states";
import { EmptyState, ErrorState } from "@/components/design/states";
import { DoctorCard } from "@/features/doctors/components/doctor-card";
import {
  doctorsService,
  type DoctorSearchParams,
} from "@/features/doctors/api/doctors.service";
import { departmentsService } from "@/features/doctors/api/departments.service";
import { queryKeys } from "@/lib/query/keys";

const PAGE_SIZE = 9;

const SORT_OPTIONS = [
  { value: "ratingAverage:desc", label: "Top rated" },
  { value: "experience:desc", label: "Most experienced" },
  { value: "consultationFee:asc", label: "Fee: low to high" },
  { value: "consultationFee:desc", label: "Fee: high to low" },
  { value: "name:asc", label: "Name A–Z" },
] as const;

const VALID_SORT_BY = new Set([
  "ratingAverage",
  "experience",
  "consultationFee",
  "name",
]);

type SortValue = (typeof SORT_OPTIONS)[number]["value"];

function parseSort(value: string | null): {
  sortBy: DoctorSearchParams["sortBy"];
  sortOrder: DoctorSearchParams["sortOrder"];
  combined: SortValue;
} {
  const [rawBy, rawOrder] = (value ?? "").split(":");
  const sortBy = VALID_SORT_BY.has(rawBy ?? "")
    ? (rawBy as DoctorSearchParams["sortBy"])
    : "ratingAverage";
  const sortOrder = rawOrder === "asc" ? "asc" : "desc";
  const combined = `${sortBy}:${sortOrder}` as SortValue;
  return {
    sortBy,
    sortOrder,
    combined: SORT_OPTIONS.some((option) => option.value === combined)
      ? combined
      : "ratingAverage:desc",
  };
}

function parsePositiveNumber(value: string | null): number | undefined {
  if (!value) return undefined;
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : undefined;
}

function parsePage(value: string | null): number {
  const parsed = Number(value);
  return Number.isInteger(parsed) && parsed >= 1 ? parsed : 1;
}

/**
 * `/doctors` catalogue.
 *
 * Filters, sorting and pagination live in the URL so searches are shareable
 * and work with browser back/forward. Only verified Doctor operators are
 * requested (`operatorType=Doctor`), never clinics.
 */
export function DoctorsDirectory() {
  const searchParams = useSearchParams();
  const filterKey = [
    searchParams.get("search") ?? "",
    searchParams.get("city") ?? "",
    searchParams.get("minFee") ?? "",
    searchParams.get("maxFee") ?? "",
  ].join("|");

  // Remount the inner form when URL text filters change externally
  // (browser back/forward, clear filters, hero search navigation).
  return <DoctorsDirectoryContent key={filterKey} />;
}

function DoctorsDirectoryContent() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const urlSearch = searchParams.get("search") ?? "";
  const urlCity = searchParams.get("city") ?? "";
  const urlDepartment = searchParams.get("department") ?? "";
  const urlMinFee = searchParams.get("minFee") ?? "";
  const urlMaxFee = searchParams.get("maxFee") ?? "";
  const urlSort = searchParams.get("sort") ?? "ratingAverage:desc";
  const urlPage = parsePage(searchParams.get("page"));

  const [searchInput, setSearchInput] = useState(urlSearch);
  const [cityInput, setCityInput] = useState(urlCity);
  const [minFeeInput, setMinFeeInput] = useState(urlMinFee);
  const [maxFeeInput, setMaxFeeInput] = useState(urlMaxFee);

  const { sortBy, sortOrder, combined: sortCombined } = parseSort(urlSort);

  const filters = useMemo<DoctorSearchParams>(() => {
    const minFee = parsePositiveNumber(urlMinFee);
    const maxFee = parsePositiveNumber(urlMaxFee);
    return {
      search: urlSearch || undefined,
      city: urlCity || undefined,
      department: urlDepartment || undefined,
      minFee: minFee !== undefined && maxFee !== undefined && minFee > maxFee ? undefined : minFee,
      maxFee: minFee !== undefined && maxFee !== undefined && minFee > maxFee ? undefined : maxFee,
      sortBy,
      sortOrder,
      page: urlPage,
      limit: PAGE_SIZE,
    };
  }, [urlSearch, urlCity, urlDepartment, urlMinFee, urlMaxFee, sortBy, sortOrder, urlPage]);

  const doctorsQuery = useQuery({
    queryKey: queryKeys.doctors.search({ ...filters }),
    queryFn: () => doctorsService.search(filters),
    placeholderData: keepPreviousData,
  });

  const departmentsQuery = useQuery({
    queryKey: queryKeys.departments.all(),
    queryFn: () => departmentsService.list(),
  });

  const departments = useMemo(
    () => departmentsQuery.data ?? [],
    [departmentsQuery.data],
  );
  const departmentNames = useMemo(
    () => new Map(departments.map((department) => [department._id, department.name])),
    [departments],
  );

  const hasActiveFilters = Boolean(
    urlSearch || urlCity || urlDepartment || urlMinFee || urlMaxFee,
  );

  function pushParams(
    updates: Record<string, string | undefined>,
    resetPage = true,
  ) {
    const params = new URLSearchParams(searchParams.toString());
    for (const [key, value] of Object.entries(updates)) {
      if (value === undefined || value === "") params.delete(key);
      else params.set(key, value);
    }
    if (resetPage && !("page" in updates)) params.delete("page");
    const query = params.toString();
    router.push(query ? `${pathname}?${query}` : pathname, { scroll: false });
  }

  function applyFilters(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const min = minFeeInput.trim();
    const max = maxFeeInput.trim();
    if (min !== "" && max !== "" && Number(min) > Number(max)) {
      // Let the user see both values; the API also validates this rule.
      pushParams({ minFee: max, maxFee: min });
      return;
    }
    pushParams({
      search: searchInput.trim(),
      city: cityInput.trim(),
      minFee: min,
      maxFee: max,
    });
  }

  function clearFilters() {
    router.push(pathname, { scroll: false });
  }

  function goToPage(page: number) {
    pushParams({ page: page > 1 ? String(page) : undefined }, false);
  }

  const items = doctorsQuery.data?.items ?? [];
  const meta = doctorsQuery.data?.meta ?? {};
  const total = meta.total ?? 0;
  const totalPages = Math.max(1, meta.totalPages ?? 1);
  const currentPage = Math.min(urlPage, totalPages);

  const paginationPages = useMemo(() => {
    const pages: number[] = [];
    const start = Math.max(1, currentPage - 2);
    const end = Math.min(totalPages, start + 4);
    for (let page = start; page <= end; page += 1) pages.push(page);
    return pages;
  }, [currentPage, totalPages]);

  return (
    <div className="space-y-8">
      <form
        onSubmit={applyFilters}
        aria-label="Filter doctors"
        className="surface-card space-y-4 p-4 sm:p-5"
      >
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <div className="space-y-1.5 md:col-span-2 xl:col-span-1">
            <Label htmlFor="doctor-search">Doctor name or specialty</Label>
            <Input
              id="doctor-search"
              type="search"
              value={searchInput}
              onChange={(event) => setSearchInput(event.target.value)}
              placeholder="e.g. Cardiology, Dr. Rahman"
              className="h-9"
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="doctor-city">City</Label>
            <Input
              id="doctor-city"
              type="text"
              value={cityInput}
              onChange={(event) => setCityInput(event.target.value)}
              placeholder="e.g. Dhaka"
              className="h-9"
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="doctor-department">Department</Label>
            <NativeSelect
              id="doctor-department"
              value={urlDepartment}
              onChange={(event) =>
                pushParams({ department: event.target.value })
              }
              className="w-full [&_select]:h-9"
            >
              <NativeSelectOption value="">All departments</NativeSelectOption>
              {departments.map((department) => (
                <NativeSelectOption key={department._id} value={department._id}>
                  {department.name}
                </NativeSelectOption>
              ))}
            </NativeSelect>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="doctor-sort">Sort by</Label>
            <NativeSelect
              id="doctor-sort"
              value={sortCombined}
              onChange={(event) => pushParams({ sort: event.target.value })}
              className="w-full [&_select]:h-9"
            >
              {SORT_OPTIONS.map((option) => (
                <NativeSelectOption key={option.value} value={option.value}>
                  {option.label}
                </NativeSelectOption>
              ))}
            </NativeSelect>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-[1fr_1fr_auto] sm:items-end">
          <div className="space-y-1.5">
            <Label htmlFor="doctor-min-fee">Minimum fee (৳)</Label>
            <Input
              id="doctor-min-fee"
              type="number"
              min={0}
              inputMode="numeric"
              value={minFeeInput}
              onChange={(event) => setMinFeeInput(event.target.value)}
              placeholder="0"
              className="h-9"
            />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="doctor-max-fee">Maximum fee (৳)</Label>
            <Input
              id="doctor-max-fee"
              type="number"
              min={0}
              inputMode="numeric"
              value={maxFeeInput}
              onChange={(event) => setMaxFeeInput(event.target.value)}
              placeholder="Any"
              className="h-9"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            <Button type="submit" size="lg" className="h-9">
              <Search aria-hidden="true" />
              Apply filters
            </Button>
            {hasActiveFilters && (
              <Button
                type="button"
                variant="outline"
                size="lg"
                className="h-9"
                onClick={clearFilters}
              >
                <FilterX aria-hidden="true" />
                Clear
              </Button>
            )}
          </div>
        </div>
      </form>

      <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-muted-foreground">
        <p aria-live="polite">
          {doctorsQuery.isPending
            ? "Searching verified doctors…"
            : `${total} verified doctor${total === 1 ? "" : "s"} found`}
        </p>
        {totalPages > 1 && (
          <p>
            Page {currentPage} of {totalPages}
          </p>
        )}
      </div>

      {doctorsQuery.isPending ? (
        <LoadingCards count={6} />
      ) : doctorsQuery.isError ? (
        <ErrorState
          title="We could not load the doctor directory"
          description="The CareSync API did not respond. Check your connection and try again."
          onRetry={() => void doctorsQuery.refetch()}
        />
      ) : items.length === 0 ? (
        <EmptyState
          icon={SearchX}
          title="No doctors match those filters"
          description={
            hasActiveFilters
              ? "Try a broader specialty, a different city, or clear the filters to see every verified doctor."
              : "Verified doctors will appear here as soon as they join CareSync."
          }
          action={
            hasActiveFilters ? (
              <Button type="button" variant="outline" size="sm" onClick={clearFilters}>
                <FilterX aria-hidden="true" />
                Clear filters
              </Button>
            ) : undefined
          }
        />
      ) : (
        <div
          className={
            doctorsQuery.isFetching
              ? "grid gap-5 opacity-60 transition-opacity sm:grid-cols-2 lg:grid-cols-3"
              : "grid gap-5 transition-opacity sm:grid-cols-2 lg:grid-cols-3"
          }
          aria-busy={doctorsQuery.isFetching}
        >
          {items.map((doctor) => (
            <DoctorCard
              key={doctor._id}
              doctor={doctor}
              departmentName={
                typeof doctor.department === "string"
                  ? departmentNames.get(doctor.department)
                  : undefined
              }
            />
          ))}
        </div>
      )}

      {totalPages > 1 && !doctorsQuery.isPending && !doctorsQuery.isError && (
        <nav
          aria-label="Doctor results pagination"
          className="flex flex-wrap items-center justify-center gap-1.5"
        >
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={currentPage <= 1}
            onClick={() => goToPage(currentPage - 1)}
          >
            <ChevronLeft aria-hidden="true" />
            Previous
          </Button>
          {paginationPages.map((page) => (
            <Button
              key={page}
              type="button"
              variant={page === currentPage ? "default" : "ghost"}
              size="icon-sm"
              aria-current={page === currentPage ? "page" : undefined}
              aria-label={`Go to page ${page}`}
              onClick={() => goToPage(page)}
            >
              {page}
            </Button>
          ))}
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={currentPage >= totalPages}
            onClick={() => goToPage(currentPage + 1)}
          >
            Next
            <ChevronRight aria-hidden="true" />
          </Button>
        </nav>
      )}
    </div>
  );
}
