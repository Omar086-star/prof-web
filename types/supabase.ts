export type Json =
  | string | number | boolean | null
  | { [key: string]: Json } | Json[];

export interface Database {
  public: {
    Tables: {
      portfolio_projects: {
        Row: {
          id: string;
          title_ar: string; title_fr: string;
          description_ar: string; description_fr: string;
          image_url: string | null;
          technologies: string[] | null;
          github_url: string | null;
          live_url: string | null;
          category: 'web' | 'mobile' | 'fullstack' | 'design';
          featured: boolean | null;
          created_at: string | null;
          updated_at: string | null;
        };
      };
      profiles: {
        Row: {
          id: string; email: string | null;
          is_admin: boolean; created_at: string | null;
        };
      };
    };
  };
}
