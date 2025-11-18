export interface TrackedEvent {
  userId: string; // From auth
  timestamp: number; // UTC timestamp
  url: string;
  title: string;
  eventType: "page_visit" | "text_input" | "scroll_deep" | "tab_active";
  
  // Optional content, e.g., from scraping
  textContent?: string; // Scraped text
  inputValue?: string;  // For text_input event
}

