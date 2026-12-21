"use client";

export function TodaySectionTitle({title,onOpen}:{title:string;onOpen:(button:HTMLButtonElement)=>void}) {
  return <div className="os-day-section-title"><h2><button type="button" className="os-day-title-link" onClick={event=>onOpen(event.currentTarget)}>{title}<span className="os-day-title-chevron" aria-hidden="true">›</span></button></h2></div>;
}
