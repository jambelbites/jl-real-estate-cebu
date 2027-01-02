"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  Bath,
  BedDouble,
  ChevronDown,
  ChevronUp,
  Maximize2,
  MapPin,
  Pin,
  X,
} from "lucide-react";
import { motion } from "framer-motion";
import {
  properties,
  type Property,
  type PropertyCategory,
  type PropertyImage,
  type PropertyStatus,
} from "@/data/properties";
import Reveal from "@/components/Reveal";

const categories: Array<"All" | PropertyCategory> = [
  "All",
  "House & Lot",
  "Condominium",
  "Townhouse",
  "Residential Lots",
  "Apartment Building",
  "Warehouse",
];

const initialPropertyCount = 6;

const listingDateFormatter = new Intl.DateTimeFormat("en-PH", {
  day: "numeric",
  month: "short",
  timeZone: "Asia/Manila",
  year: "numeric",
});

function formatSpecification(value: number | null, suffix = "") {
  return value === null ? "To be confirmed" : `${value}${suffix}`;
}

function formatListingDate(value: string) {
  return listingDateFormatter.format(new Date(value));
}

export default function PropertyListings() {
  const [category, setCategory] = useState<(typeof categories)[number]>("All");
  const [status, setStatus] = useState<PropertyStatus>("available");
  const [locationArea, setLocationArea] = useState("all");
  const [showAllProperties, setShowAllProperties] = useState(false);
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const [activeImage, setActiveImage] = useState<PropertyImage | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const imageDialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (selectedProperty && !dialog.open) dialog.showModal();
    if (!selectedProperty && dialog.open) dialog.close();
  }, [selectedProperty]);

  useEffect(() => {
    const dialog = imageDialogRef.current;
    if (!dialog) return;
    if (activeImage && !dialog.open) dialog.showModal();
    if (!activeImage && dialog.open) dialog.close();
  }, [activeImage]);

  const matchingProperties = properties.filter(
    (property) =>
      property.status === status && (category === "All" || property.category === category),
  );
  const locationOptions = Array.from(
    new Set(matchingProperties.map((property) => property.locationArea)),
  ).sort((first, second) => first.localeCompare(second));
  const visibleProperties = matchingProperties
    .filter((property) => locationArea === "all" || property.locationArea === locationArea)
    .sort((first, second) => {
      const featuredOrder = Number(second.isFeatured === true) - Number(first.isFeatured === true);
      return featuredOrder || Date.parse(second.listedAt) - Date.parse(first.listedAt);
    });
  const displayedProperties = showAllProperties
    ? visibleProperties
    : visibleProperties.slice(0, initialPropertyCount);

  function closeImage() {
    setActiveImage(null);
  }

  function closeDetails() {
    closeImage();
    setSelectedProperty(null);
  }

  return (
    <section className="listings section-shell" id="properties" aria-labelledby="properties-title">
      <Reveal className="section-heading">
        <div>
          <p className="eyebrow">
            <span className="eyebrow-rule" />
            Cebu and beyond
          </p>
          <h2 id="properties-title">
            Discover Your
            <br />
            <em>Next Home.</em>
          </h2>
        </div>
        <p className="section-intro">Explore property opportunities in Cebu and beyond.</p>
      </Reveal>

      <div className="listing-controls" aria-label="Property listing filters">
        <div className="status-tabs" role="tablist" aria-label="Listing status">
          {(["available", "sold"] as const).map((item) => (
            <button
              key={item}
              className={`status-tab${status === item ? " is-active" : ""}`}
              type="button"
              role="tab"
              id={`tab-${item}`}
              aria-controls="listing-panel"
              aria-selected={status === item}
              onClick={() => {
                setStatus(item);
                setLocationArea("all");
                setShowAllProperties(false);
              }}
            >
              {item === "available" ? "Available" : "Sold properties"}
            </button>
          ))}
        </div>
        <div className="listing-filter-row">
          <div className="category-filters" aria-label="Filter by property type">
            {categories.map((item) => (
              <button
                key={item}
                className={`filter-chip${category === item ? " is-active" : ""}`}
                type="button"
                aria-pressed={category === item}
                onClick={() => {
                  setCategory(item);
                  setLocationArea("all");
                  setShowAllProperties(false);
                }}
              >
                {item}
              </button>
            ))}
          </div>
          <label className="location-filter">
            <MapPin size={14} aria-hidden="true" />
            <span>Location</span>
            <select
              aria-label="Filter listings by location"
              value={locationArea}
              disabled={locationOptions.length < 2}
              onChange={(event) => {
                setLocationArea(event.currentTarget.value);
                setShowAllProperties(false);
              }}
            >
              <option value="all">All locations</option>
              {locationOptions.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      {visibleProperties.length ? (
        <div
          className="property-grid"
          id="listing-panel"
          role="tabpanel"
          aria-labelledby={`tab-${status}`}
          aria-live="polite"
        >
          {displayedProperties.map((property, index) => (
            <motion.article
              className="property-card"
              key={property.slug}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
            >
              <button
                className="property-image-button"
                type="button"
                onClick={() => setSelectedProperty(property)}
                aria-label={`View details for ${property.name}`}
              >
                <Image
                  src={property.images[0].src}
                  alt={property.images[0].alt}
                  fill
                  sizes="(max-width: 680px) 100vw, (max-width: 1000px) 50vw, 33vw"
                />
                <span className={`property-badge${property.isPlaceholder ? " is-placeholder" : ""}`}>
                  {property.isPlaceholder
                    ? "Sample · not a real listing"
                    : property.status === "sold"
                      ? "Sold"
                      : "Available"}
                </span>
                {property.isFeatured && (
                  <span className="property-featured-badge">
                    <Pin size={12} aria-hidden="true" />
                    Pinned
                  </span>
                )}
                <span className="image-open" aria-hidden="true">
                  <ArrowUpRight size={18} />
                </span>
              </button>
              <div className="property-copy">
                <div className="property-type-line">
                  <span>{property.category}</span>
                  <time className="property-listed-date" dateTime={property.listedAt}>
                    Listed on site · {formatListingDate(property.listedAt)}
                  </time>
                </div>
                <span className="property-location">
                  <MapPin size={13} aria-hidden="true" />
                  {property.location}
                </span>
                <div className="property-title-row">
                  <h3>{property.name}</h3>
                  <p className="property-price">
                    {property.priceLabel ?? "Price upon inquiry"}
                  </p>
                </div>
                <div className="property-specs">
                  <span>
                    <BedDouble size={15} aria-hidden="true" />
                    {property.bedroomLabel ??
                      (property.bedrooms === null
                        ? "Beds —"
                        : `${property.bedrooms} ${property.bedrooms === 1 ? "bed" : "beds"}`)}
                  </span>
                  <span>
                    <Bath size={15} aria-hidden="true" />
                    {property.bathrooms === null
                      ? "Baths —"
                      : `${property.bathrooms} ${property.bathrooms === 1 ? "bath" : "baths"}`}
                  </span>
                  <span>
                    <Maximize2 size={14} aria-hidden="true" />
                    {property.floorArea === null ? "Floor area —" : `${property.floorArea} sqm floor`}
                  </span>
                  <span>
                    <Maximize2 size={14} aria-hidden="true" />
                    {property.lotArea === null ? "Lot area —" : `${property.lotArea} sqm lot`}
                  </span>
                </div>
                <button
                  className="property-detail-link"
                  type="button"
                  onClick={() => setSelectedProperty(property)}
                >
                  View property details <ArrowUpRight size={15} aria-hidden="true" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      ) : (
        <div
          className="listing-empty"
          id="listing-panel"
          role="tabpanel"
          aria-labelledby={`tab-${status}`}
          aria-live="polite"
        >
          <span className="empty-number">—</span>
          <div>
            <h3>{status === "sold" ? "No verified sold properties yet." : "No properties in this category yet."}</h3>
            <p>
              {status === "sold"
                ? "Confirmed sales will appear here once details are provided. No sample transactions are shown."
                : locationArea !== "all"
                  ? `No properties in ${locationArea} match these filters.`
                  : "Check back soon, or get in touch and tell John Loyd what you are looking for."}
            </p>
          </div>
        </div>
      )}

      {visibleProperties.length > initialPropertyCount && (
        <div className="listing-more">
          <button
            className="listing-more-button"
            type="button"
            aria-controls="listing-panel"
            aria-expanded={showAllProperties}
            onClick={() => setShowAllProperties((showAll) => !showAll)}
          >
            {showAllProperties
              ? "Show fewer listings"
              : `See all ${visibleProperties.length} listings`}
            {showAllProperties ? (
              <ChevronUp size={16} aria-hidden="true" />
            ) : (
              <ChevronDown size={16} aria-hidden="true" />
            )}
          </button>
        </div>
      )}

      <dialog
        className="property-dialog"
        ref={dialogRef}
        aria-labelledby="property-dialog-title"
        onClose={closeDetails}
        onClick={(event) => {
          if (event.target === dialogRef.current) closeDetails();
        }}
      >
        {selectedProperty && (
          <div className="dialog-content">
            <div className="dialog-image">
              {selectedProperty.images.map((image) => (
                <button
                  className="dialog-image-item"
                  key={image.src}
                  type="button"
                  aria-label={`Open image: ${image.alt}`}
                  onClick={() => setActiveImage(image)}
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    sizes="(max-width: 760px) 45vw, 22vw"
                  />
                </button>
              ))}
              <span
                className={`property-badge${selectedProperty.isPlaceholder ? " is-placeholder" : ""}`}
              >
                {selectedProperty.isPlaceholder
                  ? "Sample · not a real listing"
                  : selectedProperty.status === "sold"
                    ? "Sold"
                    : "Available"}
              </span>
              <button
                className="dialog-close"
                type="button"
                aria-label="Close property details"
                onClick={closeDetails}
              >
                <X size={20} />
              </button>
            </div>
            <div className="dialog-copy">
              <p className="eyebrow">{selectedProperty.category}</p>
              <h2 id="property-dialog-title">{selectedProperty.name}</h2>
              <p className="dialog-location">
                <MapPin size={15} aria-hidden="true" />
                {selectedProperty.location}
              </p>
              <p className="dialog-listed-date">
                Listed on site:{" "}
                <time dateTime={selectedProperty.listedAt}>
                  {formatListingDate(selectedProperty.listedAt)}
                </time>
              </p>
              <p className="dialog-price">{selectedProperty.priceLabel ?? "Price upon inquiry"}</p>
              <p className="dialog-description">{selectedProperty.description}</p>
              <ul className="dialog-highlights">
                {selectedProperty.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
              {selectedProperty.note && <p className="dialog-note">{selectedProperty.note}</p>}
              <dl className="dialog-specs">
                <div>
                  <dt>Bedrooms / layout</dt>
                  <dd>{selectedProperty.bedroomLabel ?? formatSpecification(selectedProperty.bedrooms)}</dd>
                </div>
                <div>
                  <dt>Bathrooms</dt>
                  <dd>{formatSpecification(selectedProperty.bathrooms)}</dd>
                </div>
                <div>
                  <dt>Floor area</dt>
                  <dd>{formatSpecification(selectedProperty.floorArea, " sqm")}</dd>
                </div>
                <div>
                  <dt>Lot area</dt>
                  <dd>{formatSpecification(selectedProperty.lotArea, " sqm")}</dd>
                </div>
              </dl>
              <a className="button button-dark" href="#contact" onClick={closeDetails}>
                Ask about this property <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>
          </div>
        )}
      </dialog>
      <dialog
        className="image-lightbox"
        ref={imageDialogRef}
        aria-label={activeImage?.alt ?? "Property image preview"}
        onClose={closeImage}
        onClick={(event) => {
          if (event.target === imageDialogRef.current) closeImage();
        }}
      >
        {activeImage && (
          <div className="image-lightbox-content">
            <Image src={activeImage.src} alt={activeImage.alt} fill sizes="96vw" />
            <button
              className="image-lightbox-close"
              type="button"
              aria-label="Close image preview"
              onClick={closeImage}
            >
              <X size={20} />
            </button>
          </div>
        )}
      </dialog>
    </section>
  );
}
