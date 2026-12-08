"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { ContentRequest, PublishedImages } from "../admin/content-media";
import { getAccountScope, getServerAccountScope, subscribeAccountScope } from "../account-scope.js";
import { useCatalogRequest } from "../catalog/request";
import { isChapterSyncPilot } from "../chapters/chapter-sync-pilot";
import { chapterReviewHref } from "../chapters/chapter-sync-review";
import { readChapterSync, watchChapterSync } from "../chapters/chapter-sync-store";
import type { ChapterRun } from "../chapters/chapter-types";
import { ExploreCarousel, type ExploreItem } from "./carousel";
import { Feedback } from "../feedback-bar";

export default function CircleOSExplore() {
  const scope = useSyncExternalStore(subscribeAccountScope, getAccountScope, getServerAccountScope);
  return <ExploreCatalog key={scope.epoch} />;
}

function ExploreCatalog() {
  const request = useCatalogRequest();
  const [items, setItems] = useState<ExploreItem[]>([]);
  const [attempt, setAttempt] = useState(0);
  const [status, setStatus] = useState("loading");
  const [message, setMessage] = useState("");
  const [signInRequired, setSignInRequired] = useState(false);
  const [chapterCopies, setChapterCopies] = useState<ChapterRun[]>([]);

  useEffect(() => {
    const scope = getAccountScope();
    if (scope.kind !== "account" || !isChapterSyncPilot(window.location.hostname)) return;
    let active = true;
    const refresh = () => void readChapterSync(scope).then(ledger => {
      if (active) setChapterCopies(Object.values(ledger).filter(entry => entry.competing || entry.reviewed?.length).map(entry => entry.run));
    }).catch(() => {});
    refresh();
    const unsubscribe = watchChapterSync(scope, refresh);
    return () => { active = false; unsubscribe(); };
  }, []);

  useEffect(() => {
    let active = true;
    void request("/os/catalog?view=explore").then(async response => {
      if (response.status === 401 || response.status === 403) {
        if (active) { setSignInRequired(true); setStatus("error"); setMessage("Sign in to browse Explore."); }
        return;
      }
      if (!response.ok) throw Error("Explore unavailable");
      const data = await response.json();
      if (!Array.isArray(data)) throw Error("Explore unavailable");
      if (active) { setItems(data.filter(item => !item.withdrawn)); setStatus("ready"); setMessage(""); }
    }).catch(error => {
      if (!active) return;
      const requiresSignIn = error instanceof Error && error.message === "Sign in required";
      setSignInRequired(requiresSignIn);
      setStatus("error");
      setMessage(requiresSignIn ? "Sign in to browse Explore." : "Couldn’t open Explore.");
    });
    return () => { active = false; };
  }, [request, attempt]);

  function retry() {
    setStatus("loading");
    setSignInRequired(false);
    setAttempt(value => value + 1);
  }

  useEffect(() => {
    if (status !== "error" || signInRequired) return;
    window.addEventListener("online", retry);
    return () => window.removeEventListener("online", retry);
  }, [status, signInRequired]);

  return <ContentRequest.Provider value={request}><PublishedImages.Provider value={true}>
    <main className="os-explore" aria-label="Explore" aria-busy={status === "loading"}>
      {status === "error" && <Feedback message={message} action={signInRequired ? undefined : { label: "Try again", run: retry, requiresNetwork: true }} />}
      {status === "loading" && !items.length && <Feedback message="Opening Explore…" tone="progress" />}
      <ExploreCarousel title="Chapters" items={items.filter(item => item.kind === "chapter")} />
      {chapterCopies.length > 0 && <ul className="os-explore-status" aria-label="Saved Chapter copies">
        {chapterCopies.map(run => {
          const item = items.find(item => item.id === run.chapterId && item.version === run.chapterVersion);
          return <li key={run.runId}><a className="os-chapter-review-link" href={chapterReviewHref(run.chapterId, run.chapterVersion)}>
            Review answers{item?.title ? ` · ${item.title}` : ""}
          </a></li>;
        })}
      </ul>}
      <ExploreCarousel title="Habit/Protocol" items={items.filter(item => item.kind === "routine-template" || item.kind === "protocol-template")} />
      <ExploreCarousel title="Articles" items={items.filter(item => item.kind === "article")} />
    </main>
  </PublishedImages.Provider></ContentRequest.Provider>;
}
