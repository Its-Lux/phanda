export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: '14.18'
  }
  public: {
    Tables: {
      audit_log: {
        Row: {
          action: string
          actor_id: string | null
          actor_role: string
          changes: Json
          created_at: string
          id: number
          record_id: string | null
          table_name: string
          tenant_id: string | null
        }
        Insert: {
          action: string
          actor_id?: string | null
          actor_role: string
          changes: Json
          created_at?: string
          id?: never
          record_id?: string | null
          table_name: string
          tenant_id?: string | null
        }
        Update: {
          action?: string
          actor_id?: string | null
          actor_role?: string
          changes?: Json
          created_at?: string
          id?: never
          record_id?: string | null
          table_name?: string
          tenant_id?: string | null
        }
        Relationships: []
      }
      availability_exceptions: {
        Row: {
          ends_at: string
          id: string
          reason: string | null
          resource_id: string
          starts_at: string
          tenant_id: string
        }
        Insert: {
          ends_at: string
          id?: string
          reason?: string | null
          resource_id: string
          starts_at: string
          tenant_id: string
        }
        Update: {
          ends_at?: string
          id?: string
          reason?: string | null
          resource_id?: string
          starts_at?: string
          tenant_id?: string
        }
        Relationships: [
          {
            foreignKeyName: 'availability_exceptions_tenant_id_resource_id_fkey'
            columns: ['tenant_id', 'resource_id']
            isOneToOne: false
            referencedRelation: 'resources'
            referencedColumns: ['tenant_id', 'id']
          },
        ]
      }
      availability_rules: {
        Row: {
          end_time: string
          id: string
          resource_id: string
          start_time: string
          tenant_id: string
          weekday: number
        }
        Insert: {
          end_time: string
          id?: string
          resource_id: string
          start_time: string
          tenant_id: string
          weekday: number
        }
        Update: {
          end_time?: string
          id?: string
          resource_id?: string
          start_time?: string
          tenant_id?: string
          weekday?: number
        }
        Relationships: [
          {
            foreignKeyName: 'availability_rules_tenant_id_resource_id_fkey'
            columns: ['tenant_id', 'resource_id']
            isOneToOne: false
            referencedRelation: 'resources'
            referencedColumns: ['tenant_id', 'id']
          },
        ]
      }
      bookings: {
        Row: {
          blocked_until: string
          cancellation_reason: string | null
          cancelled_at: string | null
          created_at: string
          customer_id: string | null
          ends_at: string
          id: string
          location_id: string | null
          location_type: string
          notes: string | null
          order_id: string | null
          resource_id: string
          service_address: Json | null
          service_area_id: string | null
          service_geog: unknown
          service_id: string
          service_latitude: number | null
          service_longitude: number | null
          starts_at: string
          status: Database['public']['Enums']['booking_status']
          tenant_id: string
          updated_at: string
        }
        Insert: {
          blocked_until: string
          cancellation_reason?: string | null
          cancelled_at?: string | null
          created_at?: string
          customer_id?: string | null
          ends_at: string
          id?: string
          location_id?: string | null
          location_type?: string
          notes?: string | null
          order_id?: string | null
          resource_id: string
          service_address?: Json | null
          service_area_id?: string | null
          service_geog?: unknown
          service_id: string
          service_latitude?: number | null
          service_longitude?: number | null
          starts_at: string
          status?: Database['public']['Enums']['booking_status']
          tenant_id: string
          updated_at?: string
        }
        Update: {
          blocked_until?: string
          cancellation_reason?: string | null
          cancelled_at?: string | null
          created_at?: string
          customer_id?: string | null
          ends_at?: string
          id?: string
          location_id?: string | null
          location_type?: string
          notes?: string | null
          order_id?: string | null
          resource_id?: string
          service_address?: Json | null
          service_area_id?: string | null
          service_geog?: unknown
          service_id?: string
          service_latitude?: number | null
          service_longitude?: number | null
          starts_at?: string
          status?: Database['public']['Enums']['booking_status']
          tenant_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: 'bookings_tenant_id_customer_id_fkey'
            columns: ['tenant_id', 'customer_id']
            isOneToOne: false
            referencedRelation: 'customers'
            referencedColumns: ['tenant_id', 'id']
          },
          {
            foreignKeyName: 'bookings_tenant_id_location_id_fkey'
            columns: ['tenant_id', 'location_id']
            isOneToOne: false
            referencedRelation: 'locations'
            referencedColumns: ['tenant_id', 'id']
          },
          {
            foreignKeyName: 'bookings_tenant_id_order_id_fkey'
            columns: ['tenant_id', 'order_id']
            isOneToOne: false
            referencedRelation: 'order_fulfilment_progress'
            referencedColumns: ['tenant_id', 'order_id']
          },
          {
            foreignKeyName: 'bookings_tenant_id_order_id_fkey'
            columns: ['tenant_id', 'order_id']
            isOneToOne: false
            referencedRelation: 'orders'
            referencedColumns: ['tenant_id', 'id']
          },
          {
            foreignKeyName: 'bookings_tenant_id_order_id_fkey'
            columns: ['tenant_id', 'order_id']
            isOneToOne: false
            referencedRelation: 'refunds_due'
            referencedColumns: ['tenant_id', 'order_id']
          },
          {
            foreignKeyName: 'bookings_tenant_id_resource_id_fkey'
            columns: ['tenant_id', 'resource_id']
            isOneToOne: false
            referencedRelation: 'resources'
            referencedColumns: ['tenant_id', 'id']
          },
          {
            foreignKeyName: 'bookings_tenant_id_service_area_id_fkey'
            columns: ['tenant_id', 'service_area_id']
            isOneToOne: false
            referencedRelation: 'service_areas'
            referencedColumns: ['tenant_id', 'id']
          },
          {
            foreignKeyName: 'bookings_tenant_id_service_id_fkey'
            columns: ['tenant_id', 'service_id']
            isOneToOne: false
            referencedRelation: 'services'
            referencedColumns: ['tenant_id', 'id']
          },
        ]
      }
      catalogue_images: {
        Row: {
          alt_text: string | null
          created_at: string
          height: number | null
          id: string
          is_primary: boolean
          product_id: string | null
          service_id: string | null
          sort_order: number
          storage_path: string
          tenant_id: string
          variant_id: string | null
          width: number | null
        }
        Insert: {
          alt_text?: string | null
          created_at?: string
          height?: number | null
          id?: string
          is_primary?: boolean
          product_id?: string | null
          service_id?: string | null
          sort_order?: number
          storage_path: string
          tenant_id: string
          variant_id?: string | null
          width?: number | null
        }
        Update: {
          alt_text?: string | null
          created_at?: string
          height?: number | null
          id?: string
          is_primary?: boolean
          product_id?: string | null
          service_id?: string | null
          sort_order?: number
          storage_path?: string
          tenant_id?: string
          variant_id?: string | null
          width?: number | null
        }
        Relationships: [
          {
            foreignKeyName: 'catalogue_images_tenant_id_fkey'
            columns: ['tenant_id']
            isOneToOne: false
            referencedRelation: 'tenants'
            referencedColumns: ['id']
          },
          {
            foreignKeyName: 'catalogue_images_tenant_id_product_id_fkey'
            columns: ['tenant_id', 'product_id']
            isOneToOne: false
            referencedRelation: 'products'
            referencedColumns: ['tenant_id', 'id']
          },
          {
            foreignKeyName: 'catalogue_images_tenant_id_service_id_fkey'
            columns: ['tenant_id', 'service_id']
            isOneToOne: false
            referencedRelation: 'services'
            referencedColumns: ['tenant_id', 'id']
          },
          {
            foreignKeyName: 'catalogue_images_tenant_id_variant_id_fkey'
            columns: ['tenant_id', 'variant_id']
            isOneToOne: false
            referencedRelation: 'product_variants'
            referencedColumns: ['tenant_id', 'id']
          },
        ]
      }
      credit_note_items: {
        Row: {
          credit_note_id: string
          description: string
          id: string
          line_subtotal_cents: number
          line_tax_cents: number
          order_item_id: string
          quantity: number
          tax_rate_bps: number
          tenant_id: string
          unit_price_cents: number
        }
        Insert: {
          credit_note_id: string
          description: string
          id?: string
          line_subtotal_cents: number
          line_tax_cents: number
          order_item_id: string
          quantity: number
          tax_rate_bps: number
          tenant_id: string
          unit_price_cents: number
        }
        Update: {
          credit_note_id?: string
          description?: string
          id?: string
          line_subtotal_cents?: number
          line_tax_cents?: number
          order_item_id?: string
          quantity?: number
          tax_rate_bps?: number
          tenant_id?: string
          unit_price_cents?: number
        }
        Relationships: [
          {
            foreignKeyName: 'credit_note_items_tenant_id_credit_note_id_fkey'
            columns: ['tenant_id', 'credit_note_id']
            isOneToOne: false
            referencedRelation: 'credit_notes'
            referencedColumns: ['tenant_id', 'id']
          },
        ]
      }
      credit_notes: {
        Row: {
          created_by: string | null
          credit_note_number: number
          currency: string
          customer_id: string | null
          display_number: string | null
          id: string
          invoice_id: string
          issued_at: string
          order_id: string
          reason: string
          recipient: Json | null
          subtotal_cents: number
          supplier: Json | null
          tax_cents: number
          tenant_id: string
          total_cents: number
        }
        Insert: {
          created_by?: string | null
          credit_note_number: number
          currency: string
          customer_id?: string | null
          display_number?: string | null
          id?: string
          invoice_id: string
          issued_at?: string
          order_id: string
          reason: string
          recipient?: Json | null
          subtotal_cents?: number
          supplier?: Json | null
          tax_cents?: number
          tenant_id: string
          total_cents?: number
        }
        Update: {
          created_by?: string | null
          credit_note_number?: number
          currency?: string
          customer_id?: string | null
          display_number?: string | null
          id?: string
          invoice_id?: string
          issued_at?: string
          order_id?: string
          reason?: string
          recipient?: Json | null
          subtotal_cents?: number
          supplier?: Json | null
          tax_cents?: number
          tenant_id?: string
          total_cents?: number
        }
        Relationships: [
          {
            foreignKeyName: 'credit_notes_tenant_id_customer_id_fkey'
            columns: ['tenant_id', 'customer_id']
            isOneToOne: false
            referencedRelation: 'customers'
            referencedColumns: ['tenant_id', 'id']
          },
          {
            foreignKeyName: 'credit_notes_tenant_id_invoice_id_fkey'
            columns: ['tenant_id', 'invoice_id']
            isOneToOne: false
            referencedRelation: 'invoice_summaries'
            referencedColumns: ['tenant_id', 'id']
          },
          {
            foreignKeyName: 'credit_notes_tenant_id_invoice_id_fkey'
            columns: ['tenant_id', 'invoice_id']
            isOneToOne: false
            referencedRelation: 'invoices'
            referencedColumns: ['tenant_id', 'id']
          },
          {
            foreignKeyName: 'credit_notes_tenant_id_order_id_fkey'
            columns: ['tenant_id', 'order_id']
            isOneToOne: false
            referencedRelation: 'order_fulfilment_progress'
            referencedColumns: ['tenant_id', 'order_id']
          },
          {
            foreignKeyName: 'credit_notes_tenant_id_order_id_fkey'
            columns: ['tenant_id', 'order_id']
            isOneToOne: false
            referencedRelation: 'orders'
            referencedColumns: ['tenant_id', 'id']
          },
          {
            foreignKeyName: 'credit_notes_tenant_id_order_id_fkey'
            columns: ['tenant_id', 'order_id']
            isOneToOne: false
            referencedRelation: 'refunds_due'
            referencedColumns: ['tenant_id', 'order_id']
          },
        ]
      }
      customer_addresses: {
        Row: {
          address_line1: string
          address_line2: string | null
          city: string
          country_code: string
          created_at: string
          customer_id: string
          delivery_instructions: string | null
          geog: unknown
          id: string
          is_default: boolean
          label: string | null
          latitude: number | null
          longitude: number | null
          phone: string | null
          postal_code: string | null
          province: string | null
          recipient_name: string | null
          suburb: string | null
          tenant_id: string
          updated_at: string
        }
        Insert: {
          address_line1: string
          address_line2?: string | null
          city: string
          country_code?: string
          created_at?: string
          customer_id: string
          delivery_instructions?: string | null
          geog?: unknown
          id?: string
          is_default?: boolean
          label?: string | null
          latitude?: number | null
          longitude?: number | null
          phone?: string | null
          postal_code?: string | null
          province?: string | null
          recipient_name?: string | null
          suburb?: string | null
          tenant_id: string
          updated_at?: string
        }
        Update: {
          address_line1?: string
          address_line2?: string | null
          city?: string
          country_code?: string
          created_at?: string
          customer_id?: string
          delivery_instructions?: string | null
          geog?: unknown
          id?: string
          is_default?: boolean
          label?: string | null
          latitude?: number | null
          longitude?: number | null
          phone?: string | null
          postal_code?: string | null
          province?: string | null
          recipient_name?: string | null
          suburb?: string | null
          tenant_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: 'customer_addresses_tenant_id_customer_id_fkey'
            columns: ['tenant_id', 'customer_id']
            isOneToOne: false
            referencedRelation: 'customers'
            referencedColumns: ['tenant_id', 'id']
          },
        ]
      }
      customer_consents: {
        Row: {
          channel: string
          customer_id: string
          granted: boolean
          id: number
          recorded_at: string
          recorded_by: string | null
          source: string
          tenant_id: string
        }
        Insert: {
          channel: string
          customer_id: string
          granted: boolean
          id?: never
          recorded_at?: string
          recorded_by?: string | null
          source: string
          tenant_id: string
        }
        Update: {
          channel?: string
          customer_id?: string
          granted?: boolean
          id?: never
          recorded_at?: string
          recorded_by?: string | null
          source?: string
          tenant_id?: string
        }
        Relationships: [
          {
            foreignKeyName: 'customer_consents_tenant_id_customer_id_fkey'
            columns: ['tenant_id', 'customer_id']
            isOneToOne: false
            referencedRelation: 'customers'
            referencedColumns: ['tenant_id', 'id']
          },
        ]
      }
      customers: {
        Row: {
          anonymised_at: string | null
          auth_user_id: string | null
          billing_address_id: string | null
          company_name: string | null
          consent_updated_at: string | null
          created_at: string
          email: string
          full_name: string | null
          id: string
          marketing_email_consent: boolean
          marketing_sms_consent: boolean
          phone: string | null
          tenant_id: string
          updated_at: string
          vat_number: string | null
        }
        Insert: {
          anonymised_at?: string | null
          auth_user_id?: string | null
          billing_address_id?: string | null
          company_name?: string | null
          consent_updated_at?: string | null
          created_at?: string
          email: string
          full_name?: string | null
          id?: string
          marketing_email_consent?: boolean
          marketing_sms_consent?: boolean
          phone?: string | null
          tenant_id: string
          updated_at?: string
          vat_number?: string | null
        }
        Update: {
          anonymised_at?: string | null
          auth_user_id?: string | null
          billing_address_id?: string | null
          company_name?: string | null
          consent_updated_at?: string | null
          created_at?: string
          email?: string
          full_name?: string | null
          id?: string
          marketing_email_consent?: boolean
          marketing_sms_consent?: boolean
          phone?: string | null
          tenant_id?: string
          updated_at?: string
          vat_number?: string | null
        }
        Relationships: [
          {
            foreignKeyName: 'customers_billing_address_fk'
            columns: ['tenant_id', 'billing_address_id']
            isOneToOne: false
            referencedRelation: 'customer_addresses'
            referencedColumns: ['tenant_id', 'id']
          },
          {
            foreignKeyName: 'customers_tenant_id_fkey'
            columns: ['tenant_id']
            isOneToOne: false
            referencedRelation: 'tenants'
            referencedColumns: ['id']
          },
        ]
      }
      data_requests: {
        Row: {
          created_at: string
          customer_id: string | null
          handled_by: string | null
          id: number
          outcome: string
          reason: string | null
          request_type: string
          tenant_id: string
        }
        Insert: {
          created_at?: string
          customer_id?: string | null
          handled_by?: string | null
          id?: never
          outcome: string
          reason?: string | null
          request_type: string
          tenant_id: string
        }
        Update: {
          created_at?: string
          customer_id?: string | null
          handled_by?: string | null
          id?: never
          outcome?: string
          reason?: string | null
          request_type?: string
          tenant_id?: string
        }
        Relationships: [
          {
            foreignKeyName: 'data_requests_tenant_id_fkey'
            columns: ['tenant_id']
            isOneToOne: false
            referencedRelation: 'tenants'
            referencedColumns: ['id']
          },
        ]
      }
      discount_targets: {
        Row: {
          category_id: string | null
          discount_id: string
          id: string
          product_id: string | null
          service_id: string | null
          tenant_id: string
        }
        Insert: {
          category_id?: string | null
          discount_id: string
          id?: string
          product_id?: string | null
          service_id?: string | null
          tenant_id: string
        }
        Update: {
          category_id?: string | null
          discount_id?: string
          id?: string
          product_id?: string | null
          service_id?: string | null
          tenant_id?: string
        }
        Relationships: [
          {
            foreignKeyName: 'discount_targets_tenant_id_category_id_fkey'
            columns: ['tenant_id', 'category_id']
            isOneToOne: false
            referencedRelation: 'product_categories'
            referencedColumns: ['tenant_id', 'id']
          },
          {
            foreignKeyName: 'discount_targets_tenant_id_discount_id_fkey'
            columns: ['tenant_id', 'discount_id']
            isOneToOne: false
            referencedRelation: 'discounts'
            referencedColumns: ['tenant_id', 'id']
          },
          {
            foreignKeyName: 'discount_targets_tenant_id_product_id_fkey'
            columns: ['tenant_id', 'product_id']
            isOneToOne: false
            referencedRelation: 'products'
            referencedColumns: ['tenant_id', 'id']
          },
          {
            foreignKeyName: 'discount_targets_tenant_id_service_id_fkey'
            columns: ['tenant_id', 'service_id']
            isOneToOne: false
            referencedRelation: 'services'
            referencedColumns: ['tenant_id', 'id']
          },
        ]
      }
      discounts: {
        Row: {
          amount_cents: number | null
          applies_to: string
          code: string
          created_at: string
          description: string | null
          ends_at: string | null
          id: string
          is_active: boolean
          kind: string
          max_uses: number | null
          max_uses_per_customer: number | null
          min_order_cents: number
          percent_bps: number | null
          starts_at: string
          tenant_id: string
        }
        Insert: {
          amount_cents?: number | null
          applies_to?: string
          code: string
          created_at?: string
          description?: string | null
          ends_at?: string | null
          id?: string
          is_active?: boolean
          kind: string
          max_uses?: number | null
          max_uses_per_customer?: number | null
          min_order_cents?: number
          percent_bps?: number | null
          starts_at?: string
          tenant_id: string
        }
        Update: {
          amount_cents?: number | null
          applies_to?: string
          code?: string
          created_at?: string
          description?: string | null
          ends_at?: string | null
          id?: string
          is_active?: boolean
          kind?: string
          max_uses?: number | null
          max_uses_per_customer?: number | null
          min_order_cents?: number
          percent_bps?: number | null
          starts_at?: string
          tenant_id?: string
        }
        Relationships: [
          {
            foreignKeyName: 'discounts_tenant_id_fkey'
            columns: ['tenant_id']
            isOneToOne: false
            referencedRelation: 'tenants'
            referencedColumns: ['id']
          },
        ]
      }
      inventory_movements: {
        Row: {
          created_at: string
          created_by: string | null
          id: number
          order_id: string | null
          quantity_delta: number
          reason: string
          tenant_id: string
          variant_id: string
        }
        Insert: {
          created_at?: string
          created_by?: string | null
          id?: never
          order_id?: string | null
          quantity_delta: number
          reason: string
          tenant_id: string
          variant_id: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          id?: never
          order_id?: string | null
          quantity_delta?: number
          reason?: string
          tenant_id?: string
          variant_id?: string
        }
        Relationships: [
          {
            foreignKeyName: 'inventory_movements_tenant_id_order_id_fkey'
            columns: ['tenant_id', 'order_id']
            isOneToOne: false
            referencedRelation: 'order_fulfilment_progress'
            referencedColumns: ['tenant_id', 'order_id']
          },
          {
            foreignKeyName: 'inventory_movements_tenant_id_order_id_fkey'
            columns: ['tenant_id', 'order_id']
            isOneToOne: false
            referencedRelation: 'orders'
            referencedColumns: ['tenant_id', 'id']
          },
          {
            foreignKeyName: 'inventory_movements_tenant_id_order_id_fkey'
            columns: ['tenant_id', 'order_id']
            isOneToOne: false
            referencedRelation: 'refunds_due'
            referencedColumns: ['tenant_id', 'order_id']
          },
          {
            foreignKeyName: 'inventory_movements_tenant_id_variant_id_fkey'
            columns: ['tenant_id', 'variant_id']
            isOneToOne: false
            referencedRelation: 'product_variants'
            referencedColumns: ['tenant_id', 'id']
          },
        ]
      }
      invoices: {
        Row: {
          created_at: string
          credited_total_cents: number
          currency: string
          customer_id: string | null
          display_number: string | null
          document_type: string | null
          due_at: string | null
          id: string
          invoice_number: number
          issued_at: string | null
          order_id: string
          paid_at: string | null
          recipient: Json | null
          status: Database['public']['Enums']['invoice_status']
          subtotal_cents: number
          supplier: Json | null
          tax_cents: number
          tenant_id: string
          total_cents: number
        }
        Insert: {
          created_at?: string
          credited_total_cents?: number
          currency: string
          customer_id?: string | null
          display_number?: string | null
          document_type?: string | null
          due_at?: string | null
          id?: string
          invoice_number: number
          issued_at?: string | null
          order_id: string
          paid_at?: string | null
          recipient?: Json | null
          status?: Database['public']['Enums']['invoice_status']
          subtotal_cents: number
          supplier?: Json | null
          tax_cents: number
          tenant_id: string
          total_cents: number
        }
        Update: {
          created_at?: string
          credited_total_cents?: number
          currency?: string
          customer_id?: string | null
          display_number?: string | null
          document_type?: string | null
          due_at?: string | null
          id?: string
          invoice_number?: number
          issued_at?: string | null
          order_id?: string
          paid_at?: string | null
          recipient?: Json | null
          status?: Database['public']['Enums']['invoice_status']
          subtotal_cents?: number
          supplier?: Json | null
          tax_cents?: number
          tenant_id?: string
          total_cents?: number
        }
        Relationships: [
          {
            foreignKeyName: 'invoices_tenant_id_customer_id_fkey'
            columns: ['tenant_id', 'customer_id']
            isOneToOne: false
            referencedRelation: 'customers'
            referencedColumns: ['tenant_id', 'id']
          },
          {
            foreignKeyName: 'invoices_tenant_id_order_id_fkey'
            columns: ['tenant_id', 'order_id']
            isOneToOne: false
            referencedRelation: 'order_fulfilment_progress'
            referencedColumns: ['tenant_id', 'order_id']
          },
          {
            foreignKeyName: 'invoices_tenant_id_order_id_fkey'
            columns: ['tenant_id', 'order_id']
            isOneToOne: false
            referencedRelation: 'orders'
            referencedColumns: ['tenant_id', 'id']
          },
          {
            foreignKeyName: 'invoices_tenant_id_order_id_fkey'
            columns: ['tenant_id', 'order_id']
            isOneToOne: false
            referencedRelation: 'refunds_due'
            referencedColumns: ['tenant_id', 'order_id']
          },
        ]
      }
      locations: {
        Row: {
          address_line1: string
          address_line2: string | null
          city: string
          country_code: string
          created_at: string
          geog: unknown
          id: string
          is_active: boolean
          is_public: boolean
          latitude: number
          longitude: number
          name: string
          phone: string | null
          postal_code: string | null
          province: string | null
          suburb: string | null
          tenant_id: string
          updated_at: string
        }
        Insert: {
          address_line1: string
          address_line2?: string | null
          city: string
          country_code?: string
          created_at?: string
          geog?: unknown
          id?: string
          is_active?: boolean
          is_public?: boolean
          latitude: number
          longitude: number
          name: string
          phone?: string | null
          postal_code?: string | null
          province?: string | null
          suburb?: string | null
          tenant_id: string
          updated_at?: string
        }
        Update: {
          address_line1?: string
          address_line2?: string | null
          city?: string
          country_code?: string
          created_at?: string
          geog?: unknown
          id?: string
          is_active?: boolean
          is_public?: boolean
          latitude?: number
          longitude?: number
          name?: string
          phone?: string | null
          postal_code?: string | null
          province?: string | null
          suburb?: string | null
          tenant_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: 'locations_tenant_id_fkey'
            columns: ['tenant_id']
            isOneToOne: false
            referencedRelation: 'tenants'
            referencedColumns: ['id']
          },
        ]
      }
      notifications: {
        Row: {
          attempts: number
          channel: string
          created_at: string
          dedupe_key: string
          event_type: string
          id: string
          last_error: string | null
          locked_at: string | null
          max_attempts: number
          next_attempt_at: string
          payload: Json
          provider_message_id: string | null
          recipient: string
          recipient_name: string | null
          sent_at: string | null
          status: string
          tenant_id: string
        }
        Insert: {
          attempts?: number
          channel?: string
          created_at?: string
          dedupe_key: string
          event_type: string
          id?: string
          last_error?: string | null
          locked_at?: string | null
          max_attempts?: number
          next_attempt_at?: string
          payload?: Json
          provider_message_id?: string | null
          recipient: string
          recipient_name?: string | null
          sent_at?: string | null
          status?: string
          tenant_id: string
        }
        Update: {
          attempts?: number
          channel?: string
          created_at?: string
          dedupe_key?: string
          event_type?: string
          id?: string
          last_error?: string | null
          locked_at?: string | null
          max_attempts?: number
          next_attempt_at?: string
          payload?: Json
          provider_message_id?: string | null
          recipient?: string
          recipient_name?: string | null
          sent_at?: string | null
          status?: string
          tenant_id?: string
        }
        Relationships: [
          {
            foreignKeyName: 'notifications_tenant_id_fkey'
            columns: ['tenant_id']
            isOneToOne: false
            referencedRelation: 'tenants'
            referencedColumns: ['id']
          },
        ]
      }
      order_discounts: {
        Row: {
          amount_cents: number
          applied_at: string
          code: string
          description: string | null
          discount_id: string
          order_id: string
          tenant_id: string
        }
        Insert: {
          amount_cents: number
          applied_at?: string
          code: string
          description?: string | null
          discount_id: string
          order_id: string
          tenant_id: string
        }
        Update: {
          amount_cents?: number
          applied_at?: string
          code?: string
          description?: string | null
          discount_id?: string
          order_id?: string
          tenant_id?: string
        }
        Relationships: [
          {
            foreignKeyName: 'order_discounts_tenant_id_discount_id_fkey'
            columns: ['tenant_id', 'discount_id']
            isOneToOne: false
            referencedRelation: 'discounts'
            referencedColumns: ['tenant_id', 'id']
          },
          {
            foreignKeyName: 'order_discounts_tenant_id_order_id_fkey'
            columns: ['tenant_id', 'order_id']
            isOneToOne: false
            referencedRelation: 'order_fulfilment_progress'
            referencedColumns: ['tenant_id', 'order_id']
          },
          {
            foreignKeyName: 'order_discounts_tenant_id_order_id_fkey'
            columns: ['tenant_id', 'order_id']
            isOneToOne: false
            referencedRelation: 'orders'
            referencedColumns: ['tenant_id', 'id']
          },
          {
            foreignKeyName: 'order_discounts_tenant_id_order_id_fkey'
            columns: ['tenant_id', 'order_id']
            isOneToOne: false
            referencedRelation: 'refunds_due'
            referencedColumns: ['tenant_id', 'order_id']
          },
        ]
      }
      order_items: {
        Row: {
          description: string
          discount_cents: number
          id: string
          item_type: string
          line_subtotal_cents: number
          line_tax_cents: number
          order_id: string
          quantity: number
          service_id: string | null
          tax_rate_bps: number
          tenant_id: string
          unit_price_cents: number
          variant_id: string | null
        }
        Insert: {
          description: string
          discount_cents?: number
          id?: string
          item_type: string
          line_subtotal_cents: number
          line_tax_cents: number
          order_id: string
          quantity: number
          service_id?: string | null
          tax_rate_bps: number
          tenant_id: string
          unit_price_cents: number
          variant_id?: string | null
        }
        Update: {
          description?: string
          discount_cents?: number
          id?: string
          item_type?: string
          line_subtotal_cents?: number
          line_tax_cents?: number
          order_id?: string
          quantity?: number
          service_id?: string | null
          tax_rate_bps?: number
          tenant_id?: string
          unit_price_cents?: number
          variant_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: 'order_items_tenant_id_order_id_fkey'
            columns: ['tenant_id', 'order_id']
            isOneToOne: false
            referencedRelation: 'order_fulfilment_progress'
            referencedColumns: ['tenant_id', 'order_id']
          },
          {
            foreignKeyName: 'order_items_tenant_id_order_id_fkey'
            columns: ['tenant_id', 'order_id']
            isOneToOne: false
            referencedRelation: 'orders'
            referencedColumns: ['tenant_id', 'id']
          },
          {
            foreignKeyName: 'order_items_tenant_id_order_id_fkey'
            columns: ['tenant_id', 'order_id']
            isOneToOne: false
            referencedRelation: 'refunds_due'
            referencedColumns: ['tenant_id', 'order_id']
          },
          {
            foreignKeyName: 'order_items_tenant_id_service_id_fkey'
            columns: ['tenant_id', 'service_id']
            isOneToOne: false
            referencedRelation: 'services'
            referencedColumns: ['tenant_id', 'id']
          },
          {
            foreignKeyName: 'order_items_tenant_id_variant_id_fkey'
            columns: ['tenant_id', 'variant_id']
            isOneToOne: false
            referencedRelation: 'product_variants'
            referencedColumns: ['tenant_id', 'id']
          },
        ]
      }
      order_status_history: {
        Row: {
          changed_at: string
          changed_by: string | null
          from_status: Database['public']['Enums']['order_status'] | null
          id: number
          order_id: string
          reason: string | null
          tenant_id: string
          to_status: Database['public']['Enums']['order_status']
        }
        Insert: {
          changed_at?: string
          changed_by?: string | null
          from_status?: Database['public']['Enums']['order_status'] | null
          id?: never
          order_id: string
          reason?: string | null
          tenant_id: string
          to_status: Database['public']['Enums']['order_status']
        }
        Update: {
          changed_at?: string
          changed_by?: string | null
          from_status?: Database['public']['Enums']['order_status'] | null
          id?: never
          order_id?: string
          reason?: string | null
          tenant_id?: string
          to_status?: Database['public']['Enums']['order_status']
        }
        Relationships: [
          {
            foreignKeyName: 'order_status_history_tenant_id_order_id_fkey'
            columns: ['tenant_id', 'order_id']
            isOneToOne: false
            referencedRelation: 'order_fulfilment_progress'
            referencedColumns: ['tenant_id', 'order_id']
          },
          {
            foreignKeyName: 'order_status_history_tenant_id_order_id_fkey'
            columns: ['tenant_id', 'order_id']
            isOneToOne: false
            referencedRelation: 'orders'
            referencedColumns: ['tenant_id', 'id']
          },
          {
            foreignKeyName: 'order_status_history_tenant_id_order_id_fkey'
            columns: ['tenant_id', 'order_id']
            isOneToOne: false
            referencedRelation: 'refunds_due'
            referencedColumns: ['tenant_id', 'order_id']
          },
        ]
      }
      orders: {
        Row: {
          amount_paid_cents: number
          cancellation_reason: string | null
          cancelled_at: string | null
          confirmed_at: string | null
          currency: string
          customer_id: string | null
          delivery_address: Json | null
          delivery_geog: unknown
          delivery_latitude: number | null
          delivery_longitude: number | null
          expires_at: string | null
          fulfilled_at: string | null
          fulfilment_type: string
          id: string
          notes: string | null
          order_number: number
          payment_status: Database['public']['Enums']['payment_status']
          pickup_location_id: string | null
          placed_at: string
          refunded_at: string | null
          service_area_id: string | null
          status: Database['public']['Enums']['order_status']
          subtotal_cents: number
          tax_cents: number
          tenant_id: string
          total_cents: number
          updated_at: string
        }
        Insert: {
          amount_paid_cents?: number
          cancellation_reason?: string | null
          cancelled_at?: string | null
          confirmed_at?: string | null
          currency: string
          customer_id?: string | null
          delivery_address?: Json | null
          delivery_geog?: unknown
          delivery_latitude?: number | null
          delivery_longitude?: number | null
          expires_at?: string | null
          fulfilled_at?: string | null
          fulfilment_type?: string
          id?: string
          notes?: string | null
          order_number: number
          payment_status?: Database['public']['Enums']['payment_status']
          pickup_location_id?: string | null
          placed_at?: string
          refunded_at?: string | null
          service_area_id?: string | null
          status?: Database['public']['Enums']['order_status']
          subtotal_cents?: number
          tax_cents?: number
          tenant_id: string
          total_cents?: number
          updated_at?: string
        }
        Update: {
          amount_paid_cents?: number
          cancellation_reason?: string | null
          cancelled_at?: string | null
          confirmed_at?: string | null
          currency?: string
          customer_id?: string | null
          delivery_address?: Json | null
          delivery_geog?: unknown
          delivery_latitude?: number | null
          delivery_longitude?: number | null
          expires_at?: string | null
          fulfilled_at?: string | null
          fulfilment_type?: string
          id?: string
          notes?: string | null
          order_number?: number
          payment_status?: Database['public']['Enums']['payment_status']
          pickup_location_id?: string | null
          placed_at?: string
          refunded_at?: string | null
          service_area_id?: string | null
          status?: Database['public']['Enums']['order_status']
          subtotal_cents?: number
          tax_cents?: number
          tenant_id?: string
          total_cents?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: 'orders_tenant_id_customer_id_fkey'
            columns: ['tenant_id', 'customer_id']
            isOneToOne: false
            referencedRelation: 'customers'
            referencedColumns: ['tenant_id', 'id']
          },
          {
            foreignKeyName: 'orders_tenant_id_fkey'
            columns: ['tenant_id']
            isOneToOne: false
            referencedRelation: 'tenants'
            referencedColumns: ['id']
          },
          {
            foreignKeyName: 'orders_tenant_id_pickup_location_id_fkey'
            columns: ['tenant_id', 'pickup_location_id']
            isOneToOne: false
            referencedRelation: 'locations'
            referencedColumns: ['tenant_id', 'id']
          },
          {
            foreignKeyName: 'orders_tenant_id_service_area_id_fkey'
            columns: ['tenant_id', 'service_area_id']
            isOneToOne: false
            referencedRelation: 'service_areas'
            referencedColumns: ['tenant_id', 'id']
          },
        ]
      }
      payment_providers: {
        Row: {
          created_at: string
          display_name: string | null
          id: string
          is_enabled: boolean
          mode: string
          provider: string
          public_config: Json
          secret_hint: string | null
          secret_id: string | null
          sort_order: number
          tenant_id: string
          updated_at: string
          webhook_secret_hint: string | null
          webhook_secret_id: string | null
        }
        Insert: {
          created_at?: string
          display_name?: string | null
          id?: string
          is_enabled?: boolean
          mode?: string
          provider: string
          public_config?: Json
          secret_hint?: string | null
          secret_id?: string | null
          sort_order?: number
          tenant_id: string
          updated_at?: string
          webhook_secret_hint?: string | null
          webhook_secret_id?: string | null
        }
        Update: {
          created_at?: string
          display_name?: string | null
          id?: string
          is_enabled?: boolean
          mode?: string
          provider?: string
          public_config?: Json
          secret_hint?: string | null
          secret_id?: string | null
          sort_order?: number
          tenant_id?: string
          updated_at?: string
          webhook_secret_hint?: string | null
          webhook_secret_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: 'payment_providers_tenant_id_fkey'
            columns: ['tenant_id']
            isOneToOne: false
            referencedRelation: 'tenants'
            referencedColumns: ['id']
          },
        ]
      }
      payments: {
        Row: {
          amount_cents: number
          created_at: string
          credit_note_id: string | null
          currency: string
          id: string
          invoice_id: string | null
          kind: string
          notes: string | null
          order_id: string
          provider: string
          provider_reference: string
          received_at: string | null
          status: string
          tenant_id: string
        }
        Insert: {
          amount_cents: number
          created_at?: string
          credit_note_id?: string | null
          currency: string
          id?: string
          invoice_id?: string | null
          kind?: string
          notes?: string | null
          order_id: string
          provider: string
          provider_reference: string
          received_at?: string | null
          status?: string
          tenant_id: string
        }
        Update: {
          amount_cents?: number
          created_at?: string
          credit_note_id?: string | null
          currency?: string
          id?: string
          invoice_id?: string | null
          kind?: string
          notes?: string | null
          order_id?: string
          provider?: string
          provider_reference?: string
          received_at?: string | null
          status?: string
          tenant_id?: string
        }
        Relationships: [
          {
            foreignKeyName: 'payments_credit_note_fk'
            columns: ['tenant_id', 'credit_note_id']
            isOneToOne: false
            referencedRelation: 'credit_notes'
            referencedColumns: ['tenant_id', 'id']
          },
          {
            foreignKeyName: 'payments_tenant_id_invoice_id_fkey'
            columns: ['tenant_id', 'invoice_id']
            isOneToOne: false
            referencedRelation: 'invoice_summaries'
            referencedColumns: ['tenant_id', 'id']
          },
          {
            foreignKeyName: 'payments_tenant_id_invoice_id_fkey'
            columns: ['tenant_id', 'invoice_id']
            isOneToOne: false
            referencedRelation: 'invoices'
            referencedColumns: ['tenant_id', 'id']
          },
          {
            foreignKeyName: 'payments_tenant_id_order_id_fkey'
            columns: ['tenant_id', 'order_id']
            isOneToOne: false
            referencedRelation: 'order_fulfilment_progress'
            referencedColumns: ['tenant_id', 'order_id']
          },
          {
            foreignKeyName: 'payments_tenant_id_order_id_fkey'
            columns: ['tenant_id', 'order_id']
            isOneToOne: false
            referencedRelation: 'orders'
            referencedColumns: ['tenant_id', 'id']
          },
          {
            foreignKeyName: 'payments_tenant_id_order_id_fkey'
            columns: ['tenant_id', 'order_id']
            isOneToOne: false
            referencedRelation: 'refunds_due'
            referencedColumns: ['tenant_id', 'order_id']
          },
        ]
      }
      product_categories: {
        Row: {
          id: string
          name: string
          parent_id: string | null
          slug: string
          sort_order: number
          tenant_id: string
        }
        Insert: {
          id?: string
          name: string
          parent_id?: string | null
          slug: string
          sort_order?: number
          tenant_id: string
        }
        Update: {
          id?: string
          name?: string
          parent_id?: string | null
          slug?: string
          sort_order?: number
          tenant_id?: string
        }
        Relationships: [
          {
            foreignKeyName: 'product_categories_tenant_id_fkey'
            columns: ['tenant_id']
            isOneToOne: false
            referencedRelation: 'tenants'
            referencedColumns: ['id']
          },
          {
            foreignKeyName: 'product_categories_tenant_id_parent_id_fkey'
            columns: ['tenant_id', 'parent_id']
            isOneToOne: false
            referencedRelation: 'product_categories'
            referencedColumns: ['tenant_id', 'id']
          },
        ]
      }
      product_variants: {
        Row: {
          compare_at_cents: number | null
          created_at: string
          id: string
          is_active: boolean
          name: string | null
          price_cents: number
          product_id: string
          sku: string
          stock_on_hand: number
          tenant_id: string
          track_inventory: boolean
          updated_at: string
        }
        Insert: {
          compare_at_cents?: number | null
          created_at?: string
          id?: string
          is_active?: boolean
          name?: string | null
          price_cents: number
          product_id: string
          sku: string
          stock_on_hand?: number
          tenant_id: string
          track_inventory?: boolean
          updated_at?: string
        }
        Update: {
          compare_at_cents?: number | null
          created_at?: string
          id?: string
          is_active?: boolean
          name?: string | null
          price_cents?: number
          product_id?: string
          sku?: string
          stock_on_hand?: number
          tenant_id?: string
          track_inventory?: boolean
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: 'product_variants_tenant_id_product_id_fkey'
            columns: ['tenant_id', 'product_id']
            isOneToOne: false
            referencedRelation: 'products'
            referencedColumns: ['tenant_id', 'id']
          },
        ]
      }
      products: {
        Row: {
          category_id: string | null
          created_at: string
          description: string | null
          id: string
          name: string
          search_vector: unknown
          slug: string
          status: Database['public']['Enums']['product_status']
          tax_rate_bps: number
          tenant_id: string
          updated_at: string
        }
        Insert: {
          category_id?: string | null
          created_at?: string
          description?: string | null
          id?: string
          name: string
          search_vector?: unknown
          slug: string
          status?: Database['public']['Enums']['product_status']
          tax_rate_bps?: number
          tenant_id: string
          updated_at?: string
        }
        Update: {
          category_id?: string | null
          created_at?: string
          description?: string | null
          id?: string
          name?: string
          search_vector?: unknown
          slug?: string
          status?: Database['public']['Enums']['product_status']
          tax_rate_bps?: number
          tenant_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: 'products_tenant_id_category_id_fkey'
            columns: ['tenant_id', 'category_id']
            isOneToOne: false
            referencedRelation: 'product_categories'
            referencedColumns: ['tenant_id', 'id']
          },
          {
            foreignKeyName: 'products_tenant_id_fkey'
            columns: ['tenant_id']
            isOneToOne: false
            referencedRelation: 'tenants'
            referencedColumns: ['id']
          },
        ]
      }
      resources: {
        Row: {
          id: string
          is_active: boolean
          kind: Database['public']['Enums']['resource_kind']
          name: string
          tenant_id: string
          timezone: string
          user_id: string | null
        }
        Insert: {
          id?: string
          is_active?: boolean
          kind?: Database['public']['Enums']['resource_kind']
          name: string
          tenant_id: string
          timezone?: string
          user_id?: string | null
        }
        Update: {
          id?: string
          is_active?: boolean
          kind?: Database['public']['Enums']['resource_kind']
          name?: string
          tenant_id?: string
          timezone?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: 'resources_tenant_id_fkey'
            columns: ['tenant_id']
            isOneToOne: false
            referencedRelation: 'tenants'
            referencedColumns: ['id']
          },
        ]
      }
      return_items: {
        Row: {
          description: string
          id: string
          line_subtotal_cents: number
          line_tax_cents: number
          order_item_id: string
          quantity: number
          restocked: boolean
          return_id: string
          tenant_id: string
        }
        Insert: {
          description: string
          id?: string
          line_subtotal_cents: number
          line_tax_cents: number
          order_item_id: string
          quantity: number
          restocked: boolean
          return_id: string
          tenant_id: string
        }
        Update: {
          description?: string
          id?: string
          line_subtotal_cents?: number
          line_tax_cents?: number
          order_item_id?: string
          quantity?: number
          restocked?: boolean
          return_id?: string
          tenant_id?: string
        }
        Relationships: [
          {
            foreignKeyName: 'return_items_tenant_id_return_id_fkey'
            columns: ['tenant_id', 'return_id']
            isOneToOne: false
            referencedRelation: 'returns'
            referencedColumns: ['tenant_id', 'id']
          },
        ]
      }
      returns: {
        Row: {
          created_at: string
          created_by: string | null
          credit_note_id: string | null
          display_number: string
          id: string
          order_id: string
          reason: string
          refund_payment_id: string | null
          return_number: number
          tenant_id: string
          value_cents: number
        }
        Insert: {
          created_at?: string
          created_by?: string | null
          credit_note_id?: string | null
          display_number: string
          id?: string
          order_id: string
          reason: string
          refund_payment_id?: string | null
          return_number: number
          tenant_id: string
          value_cents?: number
        }
        Update: {
          created_at?: string
          created_by?: string | null
          credit_note_id?: string | null
          display_number?: string
          id?: string
          order_id?: string
          reason?: string
          refund_payment_id?: string | null
          return_number?: number
          tenant_id?: string
          value_cents?: number
        }
        Relationships: [
          {
            foreignKeyName: 'returns_tenant_id_credit_note_id_fkey'
            columns: ['tenant_id', 'credit_note_id']
            isOneToOne: false
            referencedRelation: 'credit_notes'
            referencedColumns: ['tenant_id', 'id']
          },
          {
            foreignKeyName: 'returns_tenant_id_order_id_fkey'
            columns: ['tenant_id', 'order_id']
            isOneToOne: false
            referencedRelation: 'order_fulfilment_progress'
            referencedColumns: ['tenant_id', 'order_id']
          },
          {
            foreignKeyName: 'returns_tenant_id_order_id_fkey'
            columns: ['tenant_id', 'order_id']
            isOneToOne: false
            referencedRelation: 'orders'
            referencedColumns: ['tenant_id', 'id']
          },
          {
            foreignKeyName: 'returns_tenant_id_order_id_fkey'
            columns: ['tenant_id', 'order_id']
            isOneToOne: false
            referencedRelation: 'refunds_due'
            referencedColumns: ['tenant_id', 'order_id']
          },
        ]
      }
      service_areas: {
        Row: {
          area: unknown
          area_geojson: Json
          created_at: string
          delivery_fee_cents: number
          fee_tax_rate_bps: number
          id: string
          is_active: boolean
          kind: string
          location_id: string | null
          min_order_cents: number
          name: string
          tenant_id: string
          updated_at: string
        }
        Insert: {
          area?: unknown
          area_geojson: Json
          created_at?: string
          delivery_fee_cents?: number
          fee_tax_rate_bps?: number
          id?: string
          is_active?: boolean
          kind?: string
          location_id?: string | null
          min_order_cents?: number
          name: string
          tenant_id: string
          updated_at?: string
        }
        Update: {
          area?: unknown
          area_geojson?: Json
          created_at?: string
          delivery_fee_cents?: number
          fee_tax_rate_bps?: number
          id?: string
          is_active?: boolean
          kind?: string
          location_id?: string | null
          min_order_cents?: number
          name?: string
          tenant_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: 'service_areas_tenant_id_fkey'
            columns: ['tenant_id']
            isOneToOne: false
            referencedRelation: 'tenants'
            referencedColumns: ['id']
          },
          {
            foreignKeyName: 'service_areas_tenant_id_location_id_fkey'
            columns: ['tenant_id', 'location_id']
            isOneToOne: false
            referencedRelation: 'locations'
            referencedColumns: ['tenant_id', 'id']
          },
        ]
      }
      service_resources: {
        Row: {
          resource_id: string
          service_id: string
          tenant_id: string
        }
        Insert: {
          resource_id: string
          service_id: string
          tenant_id: string
        }
        Update: {
          resource_id?: string
          service_id?: string
          tenant_id?: string
        }
        Relationships: [
          {
            foreignKeyName: 'service_resources_tenant_id_resource_id_fkey'
            columns: ['tenant_id', 'resource_id']
            isOneToOne: false
            referencedRelation: 'resources'
            referencedColumns: ['tenant_id', 'id']
          },
          {
            foreignKeyName: 'service_resources_tenant_id_service_id_fkey'
            columns: ['tenant_id', 'service_id']
            isOneToOne: false
            referencedRelation: 'services'
            referencedColumns: ['tenant_id', 'id']
          },
        ]
      }
      services: {
        Row: {
          buffer_minutes: number
          created_at: string
          description: string | null
          duration_minutes: number
          id: string
          is_active: boolean
          name: string
          price_cents: number
          search_vector: unknown
          tax_rate_bps: number
          tenant_id: string
          updated_at: string
        }
        Insert: {
          buffer_minutes?: number
          created_at?: string
          description?: string | null
          duration_minutes: number
          id?: string
          is_active?: boolean
          name: string
          price_cents: number
          search_vector?: unknown
          tax_rate_bps?: number
          tenant_id: string
          updated_at?: string
        }
        Update: {
          buffer_minutes?: number
          created_at?: string
          description?: string | null
          duration_minutes?: number
          id?: string
          is_active?: boolean
          name?: string
          price_cents?: number
          search_vector?: unknown
          tax_rate_bps?: number
          tenant_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: 'services_tenant_id_fkey'
            columns: ['tenant_id']
            isOneToOne: false
            referencedRelation: 'tenants'
            referencedColumns: ['id']
          },
        ]
      }
      shipment_items: {
        Row: {
          id: string
          order_item_id: string
          quantity: number
          shipment_id: string
          tenant_id: string
        }
        Insert: {
          id?: string
          order_item_id: string
          quantity: number
          shipment_id: string
          tenant_id: string
        }
        Update: {
          id?: string
          order_item_id?: string
          quantity?: number
          shipment_id?: string
          tenant_id?: string
        }
        Relationships: [
          {
            foreignKeyName: 'shipment_items_tenant_id_shipment_id_fkey'
            columns: ['tenant_id', 'shipment_id']
            isOneToOne: false
            referencedRelation: 'shipments'
            referencedColumns: ['tenant_id', 'id']
          },
        ]
      }
      shipments: {
        Row: {
          cancelled_at: string | null
          carrier: string | null
          created_at: string
          created_by: string | null
          delivered_at: string | null
          display_number: string
          id: string
          method: string
          notes: string | null
          order_id: string
          shipment_number: number
          shipped_at: string | null
          status: string
          tenant_id: string
          tracking_number: string | null
          tracking_url: string | null
          updated_at: string
        }
        Insert: {
          cancelled_at?: string | null
          carrier?: string | null
          created_at?: string
          created_by?: string | null
          delivered_at?: string | null
          display_number: string
          id?: string
          method?: string
          notes?: string | null
          order_id: string
          shipment_number: number
          shipped_at?: string | null
          status?: string
          tenant_id: string
          tracking_number?: string | null
          tracking_url?: string | null
          updated_at?: string
        }
        Update: {
          cancelled_at?: string | null
          carrier?: string | null
          created_at?: string
          created_by?: string | null
          delivered_at?: string | null
          display_number?: string
          id?: string
          method?: string
          notes?: string | null
          order_id?: string
          shipment_number?: number
          shipped_at?: string | null
          status?: string
          tenant_id?: string
          tracking_number?: string | null
          tracking_url?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: 'shipments_tenant_id_order_id_fkey'
            columns: ['tenant_id', 'order_id']
            isOneToOne: false
            referencedRelation: 'order_fulfilment_progress'
            referencedColumns: ['tenant_id', 'order_id']
          },
          {
            foreignKeyName: 'shipments_tenant_id_order_id_fkey'
            columns: ['tenant_id', 'order_id']
            isOneToOne: false
            referencedRelation: 'orders'
            referencedColumns: ['tenant_id', 'id']
          },
          {
            foreignKeyName: 'shipments_tenant_id_order_id_fkey'
            columns: ['tenant_id', 'order_id']
            isOneToOne: false
            referencedRelation: 'refunds_due'
            referencedColumns: ['tenant_id', 'order_id']
          },
        ]
      }
      tenant_bank_details: {
        Row: {
          account_holder: string
          account_number: string
          account_type: string | null
          bank_name: string
          branch_code: string | null
          tenant_id: string
          updated_at: string
        }
        Insert: {
          account_holder: string
          account_number: string
          account_type?: string | null
          bank_name: string
          branch_code?: string | null
          tenant_id: string
          updated_at?: string
        }
        Update: {
          account_holder?: string
          account_number?: string
          account_type?: string | null
          bank_name?: string
          branch_code?: string | null
          tenant_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: 'tenant_bank_details_tenant_id_fkey'
            columns: ['tenant_id']
            isOneToOne: true
            referencedRelation: 'tenants'
            referencedColumns: ['id']
          },
        ]
      }
      tenant_counters: {
        Row: {
          counter: string
          tenant_id: string
          value: number
        }
        Insert: {
          counter: string
          tenant_id: string
          value?: number
        }
        Update: {
          counter?: string
          tenant_id?: string
          value?: number
        }
        Relationships: [
          {
            foreignKeyName: 'tenant_counters_tenant_id_fkey'
            columns: ['tenant_id']
            isOneToOne: false
            referencedRelation: 'tenants'
            referencedColumns: ['id']
          },
        ]
      }
      tenant_invitations: {
        Row: {
          accepted_at: string | null
          accepted_by: string | null
          created_at: string
          email: string
          expires_at: string
          id: string
          invited_by: string | null
          revoked_at: string | null
          role: Database['public']['Enums']['tenant_role']
          tenant_id: string
        }
        Insert: {
          accepted_at?: string | null
          accepted_by?: string | null
          created_at?: string
          email: string
          expires_at: string
          id?: string
          invited_by?: string | null
          revoked_at?: string | null
          role: Database['public']['Enums']['tenant_role']
          tenant_id: string
        }
        Update: {
          accepted_at?: string | null
          accepted_by?: string | null
          created_at?: string
          email?: string
          expires_at?: string
          id?: string
          invited_by?: string | null
          revoked_at?: string | null
          role?: Database['public']['Enums']['tenant_role']
          tenant_id?: string
        }
        Relationships: [
          {
            foreignKeyName: 'tenant_invitations_tenant_id_fkey'
            columns: ['tenant_id']
            isOneToOne: false
            referencedRelation: 'tenants'
            referencedColumns: ['id']
          },
        ]
      }
      tenant_members: {
        Row: {
          created_at: string
          role: Database['public']['Enums']['tenant_role']
          tenant_id: string
          user_id: string
        }
        Insert: {
          created_at?: string
          role?: Database['public']['Enums']['tenant_role']
          tenant_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          role?: Database['public']['Enums']['tenant_role']
          tenant_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: 'tenant_members_tenant_id_fkey'
            columns: ['tenant_id']
            isOneToOne: false
            referencedRelation: 'tenants'
            referencedColumns: ['id']
          },
        ]
      }
      tenants: {
        Row: {
          address_line1: string | null
          address_line2: string | null
          booking_cancel_notice_hours: number
          booking_horizon_days: number
          booking_lead_minutes: number
          business_type: string
          city: string | null
          contact_email: string | null
          contact_phone: string | null
          country_code: string
          created_at: string
          credit_note_prefix: string
          currency: string
          deactivated_at: string | null
          deactivation_reason: string | null
          id: string
          invoice_prefix: string
          is_active: boolean
          legal_name: string | null
          logo_path: string | null
          modules: Json
          name: string
          notification_preferences: Json
          pending_order_ttl_minutes: number
          postal_code: string | null
          province: string | null
          registration_number: string | null
          slug: string
          suburb: string | null
          suspended_at: string | null
          suspension_reason: string | null
          timezone: string
          vat_number: string | null
          vat_registered: boolean
        }
        Insert: {
          address_line1?: string | null
          address_line2?: string | null
          booking_cancel_notice_hours?: number
          booking_horizon_days?: number
          booking_lead_minutes?: number
          business_type?: string
          city?: string | null
          contact_email?: string | null
          contact_phone?: string | null
          country_code?: string
          created_at?: string
          credit_note_prefix?: string
          currency?: string
          deactivated_at?: string | null
          deactivation_reason?: string | null
          id?: string
          invoice_prefix?: string
          is_active?: boolean
          legal_name?: string | null
          logo_path?: string | null
          modules?: Json
          name: string
          notification_preferences?: Json
          pending_order_ttl_minutes?: number
          postal_code?: string | null
          province?: string | null
          registration_number?: string | null
          slug: string
          suburb?: string | null
          suspended_at?: string | null
          suspension_reason?: string | null
          timezone?: string
          vat_number?: string | null
          vat_registered?: boolean
        }
        Update: {
          address_line1?: string | null
          address_line2?: string | null
          booking_cancel_notice_hours?: number
          booking_horizon_days?: number
          booking_lead_minutes?: number
          business_type?: string
          city?: string | null
          contact_email?: string | null
          contact_phone?: string | null
          country_code?: string
          created_at?: string
          credit_note_prefix?: string
          currency?: string
          deactivated_at?: string | null
          deactivation_reason?: string | null
          id?: string
          invoice_prefix?: string
          is_active?: boolean
          legal_name?: string | null
          logo_path?: string | null
          modules?: Json
          name?: string
          notification_preferences?: Json
          pending_order_ttl_minutes?: number
          postal_code?: string | null
          province?: string | null
          registration_number?: string | null
          slug?: string
          suburb?: string | null
          suspended_at?: string | null
          suspension_reason?: string | null
          timezone?: string
          vat_number?: string | null
          vat_registered?: boolean
        }
        Relationships: []
      }
    }
    Views: {
      invoice_summaries: {
        Row: {
          amount_paid_cents: number | null
          balance_due_cents: number | null
          credited_total_cents: number | null
          currency: string | null
          customer_id: string | null
          display_number: string | null
          document_type: string | null
          due_at: string | null
          fully_credited: boolean | null
          id: string | null
          invoice_number: number | null
          issued_at: string | null
          order_id: string | null
          order_number: number | null
          overdue: boolean | null
          paid_at: string | null
          status: Database['public']['Enums']['invoice_status'] | null
          subtotal_cents: number | null
          tax_cents: number | null
          tenant_id: string | null
          total_cents: number | null
        }
        Relationships: [
          {
            foreignKeyName: 'invoices_tenant_id_customer_id_fkey'
            columns: ['tenant_id', 'customer_id']
            isOneToOne: false
            referencedRelation: 'customers'
            referencedColumns: ['tenant_id', 'id']
          },
          {
            foreignKeyName: 'invoices_tenant_id_order_id_fkey'
            columns: ['tenant_id', 'order_id']
            isOneToOne: false
            referencedRelation: 'order_fulfilment_progress'
            referencedColumns: ['tenant_id', 'order_id']
          },
          {
            foreignKeyName: 'invoices_tenant_id_order_id_fkey'
            columns: ['tenant_id', 'order_id']
            isOneToOne: false
            referencedRelation: 'orders'
            referencedColumns: ['tenant_id', 'id']
          },
          {
            foreignKeyName: 'invoices_tenant_id_order_id_fkey'
            columns: ['tenant_id', 'order_id']
            isOneToOne: false
            referencedRelation: 'refunds_due'
            referencedColumns: ['tenant_id', 'order_id']
          },
        ]
      }
      order_fulfilment_progress: {
        Row: {
          delivered_units: number | null
          order_id: string | null
          order_number: number | null
          ordered_units: number | null
          shipped_units: number | null
          status: Database['public']['Enums']['order_status'] | null
          tenant_id: string | null
          unassigned_units: number | null
        }
        Relationships: [
          {
            foreignKeyName: 'orders_tenant_id_fkey'
            columns: ['tenant_id']
            isOneToOne: false
            referencedRelation: 'tenants'
            referencedColumns: ['id']
          },
        ]
      }
      refunds_due: {
        Row: {
          amount_paid_cents: number | null
          credited_cents: number | null
          currency: string | null
          customer_id: string | null
          order_id: string | null
          order_number: number | null
          payable_cents: number | null
          refund_due_cents: number | null
          status: Database['public']['Enums']['order_status'] | null
          tenant_id: string | null
          total_cents: number | null
        }
        Relationships: [
          {
            foreignKeyName: 'orders_tenant_id_customer_id_fkey'
            columns: ['tenant_id', 'customer_id']
            isOneToOne: false
            referencedRelation: 'customers'
            referencedColumns: ['tenant_id', 'id']
          },
          {
            foreignKeyName: 'orders_tenant_id_fkey'
            columns: ['tenant_id']
            isOneToOne: false
            referencedRelation: 'tenants'
            referencedColumns: ['id']
          },
        ]
      }
    }
    Functions: {
      accept_invitation: { Args: { p_token: string }; Returns: string }
      admin_suspend_store: {
        Args: { p_reason: string; p_tenant_id: string }
        Returns: undefined
      }
      admin_unsuspend_store: {
        Args: { p_reactivate?: boolean; p_tenant_id: string }
        Returns: undefined
      }
      anonymise_customer: {
        Args: { p_customer_id: string; p_reason?: string }
        Returns: Json
      }
      apply_business_template: {
        Args: { p_business_type: string; p_tenant_id: string }
        Returns: undefined
      }
      apply_discount_code: {
        Args: { p_code: string; p_order_id: string }
        Returns: Json
      }
      audit_trail: {
        Args: {
          p_before?: string
          p_limit?: number
          p_record_id?: string
          p_table_name?: string
          p_tenant_id: string
        }
        Returns: {
          action: string
          actor_email: string
          actor_role: string
          changes: Json
          created_at: string
          id: number
          record_id: string
          table_name: string
        }[]
      }
      cancel_booking: {
        Args: { p_booking_id: string; p_reason?: string }
        Returns: undefined
      }
      cancel_order: {
        Args: { p_order_id: string; p_reason?: string }
        Returns: undefined
      }
      cancel_shipment: { Args: { p_shipment_id: string }; Returns: undefined }
      check_service_coverage: {
        Args: {
          p_kind?: string
          p_latitude: number
          p_longitude: number
          p_tenant_id: string
        }
        Returns: {
          area_name: string
          covered: boolean
          delivery_fee_cents: number
          min_order_cents: number
          service_area_id: string
        }[]
      }
      claim_notifications: {
        Args: { p_batch?: number }
        Returns: {
          attempts: number
          channel: string
          created_at: string
          dedupe_key: string
          event_type: string
          id: string
          last_error: string | null
          locked_at: string | null
          max_attempts: number
          next_attempt_at: string
          payload: Json
          provider_message_id: string | null
          recipient: string
          recipient_name: string | null
          sent_at: string | null
          status: string
          tenant_id: string
        }[]
        SetofOptions: {
          from: '*'
          to: 'notifications'
          isOneToOne: false
          isSetofReturn: true
        }
      }
      complete_notification: {
        Args: {
          p_error?: string
          p_id: string
          p_provider_message_id?: string
          p_success: boolean
        }
        Returns: string
      }
      create_booking: {
        Args: {
          p_customer_id?: string
          p_notes?: string
          p_resource_id: string
          p_service_id: string
          p_starts_at: string
          p_tenant_id: string
        }
        Returns: string
      }
      create_invitation: {
        Args: {
          p_email: string
          p_expires_days?: number
          p_role?: Database['public']['Enums']['tenant_role']
          p_tenant_id: string
        }
        Returns: Json
      }
      create_shipment: {
        Args: {
          p_carrier?: string
          p_lines?: Json
          p_method?: string
          p_notes?: string
          p_order_id: string
          p_ship_now?: boolean
          p_tracking_number?: string
          p_tracking_url?: string
        }
        Returns: Json
      }
      create_tenant: {
        Args: { p_name: string; p_slug: string }
        Returns: string
      }
      dashboard_kpis: {
        Args: {
          p_from: string
          p_low_stock_level?: number
          p_tenant_id: string
          p_to: string
        }
        Returns: {
          average_order_cents: number
          bookings: number
          confirmed_to_fulfil_now: number
          low_stock_variants_now: number
          net_sales_cents: number
          new_customers: number
          orders: number
          overdue_amount_now_cents: number
          overdue_invoices_now: number
          pending_orders_now: number
          refunds_owed_now_cents: number
          returns_cents: number
          total_cents: number
          vat_cents: number
        }[]
      }
      deactivate_store: {
        Args: { p_reason?: string; p_tenant_id: string }
        Returns: Json
      }
      export_customer_data: {
        Args: { p_customer_id?: string; p_tenant_id: string }
        Returns: Json
      }
      get_available_slots: {
        Args: {
          p_from: string
          p_resource_id?: string
          p_service_id: string
          p_step_minutes?: number
          p_tenant_id: string
          p_to?: string
        }
        Returns: {
          ends_at: string
          resource_id: string
          resource_name: string
          starts_at: string
        }[]
      }
      get_payment_provider_secret: {
        Args: { p_kind?: string; p_provider: string; p_tenant_id: string }
        Returns: string
      }
      issue_credit_note: {
        Args: { p_invoice_id: string; p_lines?: Json; p_reason: string }
        Returns: string
      }
      issue_invoice: {
        Args: { p_due_days?: number; p_order_id: string }
        Returns: string
      }
      join_store: {
        Args: { p_full_name?: string; p_phone?: string; p_tenant_id: string }
        Returns: string
      }
      list_payment_methods: {
        Args: { p_tenant_id: string }
        Returns: {
          display_name: string
          mode: string
          provider: string
          public_config: Json
        }[]
      }
      mark_shipment_delivered: {
        Args: { p_shipment_id: string }
        Returns: undefined
      }
      mark_shipment_shipped: {
        Args: {
          p_carrier?: string
          p_shipment_id: string
          p_tracking_number?: string
          p_tracking_url?: string
        }
        Returns: string
      }
      marketing_audience: {
        Args: { p_channel?: string; p_tenant_id: string }
        Returns: {
          consented_at: string
          customer_id: string
          email: string
          full_name: string
          phone: string
        }[]
      }
      nearby_locations: {
        Args: {
          p_latitude: number
          p_limit?: number
          p_longitude: number
          p_radius_km?: number
          p_tenant_id?: string
        }
        Returns: {
          address_line1: string
          city: string
          distance_km: number
          id: string
          latitude: number
          longitude: number
          name: string
          phone: string
          suburb: string
          tenant_id: string
          tenant_name: string
          tenant_slug: string
        }[]
      }
      orphaned_catalogue_files: {
        Args: { p_older_than?: string; p_tenant_id: string }
        Returns: {
          created_at: string
          storage_path: string
        }[]
      }
      peek_invitation: {
        Args: { p_token: string }
        Returns: {
          email: string
          expires_at: string
          role: Database['public']['Enums']['tenant_role']
          status: string
          store_name: string
          store_slug: string
        }[]
      }
      place_order: {
        Args: {
          p_customer_id?: string
          p_items: Json
          p_notes?: string
          p_tenant_id: string
        }
        Returns: string
      }
      process_return: {
        Args: {
          p_lines: Json
          p_order_id: string
          p_reason: string
          p_refund_amount_cents?: number
          p_refund_provider?: string
          p_refund_reference?: string
        }
        Returns: Json
      }
      reactivate_store: { Args: { p_tenant_id: string }; Returns: undefined }
      record_refund: {
        Args: {
          p_amount_cents: number
          p_credit_note_id?: string
          p_order_id: string
          p_provider?: string
          p_reason: string
          p_reference?: string
        }
        Returns: string
      }
      remove_discount_code: { Args: { p_order_id: string }; Returns: undefined }
      remove_payment_provider: {
        Args: { p_provider: string; p_tenant_id: string }
        Returns: undefined
      }
      retry_notification: { Args: { p_id: string }; Returns: undefined }
      revoke_invitation: {
        Args: { p_invitation_id: string }
        Returns: undefined
      }
      sales_summary: {
        Args: {
          p_from: string
          p_group_by?: string
          p_tenant_id: string
          p_to: string
        }
        Returns: {
          average_order_cents: number
          discount_cents: number
          fees_cents: number
          gross_cents: number
          net_sales_cents: number
          orders: number
          payments_received_cents: number
          period_start: string
          refunds_paid_cents: number
          returns_cents: number
          total_cents: number
          vat_cents: number
        }[]
      }
      search_catalogue: {
        Args: {
          p_active_only?: boolean
          p_category_id?: string
          p_kinds?: string[]
          p_limit?: number
          p_offset?: number
          p_query?: string
          p_tenant_id: string
        }
        Returns: {
          description: string
          from_price_cents: number
          id: string
          kind: string
          name: string
          primary_image_path: string
          score: number
          slug: string
          status: string
          total_count: number
        }[]
      }
      set_booking_location: {
        Args: {
          p_address_id?: string
          p_booking_id: string
          p_location_id?: string
          p_type: string
        }
        Returns: undefined
      }
      set_marketing_consent: {
        Args: {
          p_channel?: string
          p_customer_id?: string
          p_granted: boolean
          p_source?: string
          p_tenant_id: string
        }
        Returns: undefined
      }
      set_order_fulfilment: {
        Args: {
          p_address_id?: string
          p_location_id?: string
          p_order_id: string
          p_type: string
        }
        Returns: undefined
      }
      set_payment_provider: {
        Args: {
          p_display_name?: string
          p_enabled?: boolean
          p_mode?: string
          p_provider: string
          p_public_config?: Json
          p_secret?: string
          p_sort_order?: number
          p_tenant_id: string
          p_webhook_secret?: string
        }
        Returns: undefined
      }
      tenant_member_directory: {
        Args: { p_tenant_id: string }
        Returns: {
          email: string
          is_me: boolean
          joined_at: string
          role: Database['public']['Enums']['tenant_role']
          user_id: string
        }[]
      }
      top_items: {
        Args: {
          p_from: string
          p_limit?: number
          p_tenant_id: string
          p_to: string
        }
        Returns: {
          item_id: string
          kind: string
          name: string
          net_revenue_excl_cents: number
          net_units: number
          returned_excl_cents: number
          revenue_excl_cents: number
          units_returned: number
          units_sold: number
        }[]
      }
      update_my_customer_profile: {
        Args: {
          p_billing_address_id?: string
          p_company_name?: string
          p_full_name?: string
          p_phone?: string
          p_tenant_id: string
          p_vat_number?: string
        }
        Returns: undefined
      }
      vat_report: {
        Args: { p_from: string; p_tenant_id: string; p_to: string }
        Returns: {
          credited_excl_cents: number
          credited_vat_cents: number
          invoiced_excl_cents: number
          invoiced_vat_cents: number
          net_excl_cents: number
          net_vat_cents: number
          tax_rate_bps: number
        }[]
      }
    }
    Enums: {
      booking_status: 'pending' | 'confirmed' | 'cancelled' | 'completed' | 'no_show'
      invoice_status: 'draft' | 'issued' | 'paid' | 'void'
      order_status: 'pending' | 'confirmed' | 'fulfilled' | 'cancelled' | 'refunded'
      payment_status: 'unpaid' | 'partially_paid' | 'paid' | 'refunded'
      product_status: 'draft' | 'active' | 'archived'
      resource_kind: 'staff' | 'room' | 'equipment'
      tenant_role: 'owner' | 'admin' | 'member' | 'viewer'
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, '__InternalSupabase'>

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, 'public'>]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema['Tables'] & DefaultSchema['Views'])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables'] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Views'])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables'] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Views'])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema['Tables'] & DefaultSchema['Views'])
    ? (DefaultSchema['Tables'] & DefaultSchema['Views'])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    keyof DefaultSchema['Tables'] | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables']
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables'][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema['Tables']
    ? DefaultSchema['Tables'][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    keyof DefaultSchema['Tables'] | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables']
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions['schema']]['Tables'][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema['Tables']
    ? DefaultSchema['Tables'][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    keyof DefaultSchema['Enums'] | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions['schema']]['Enums']
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions['schema']]['Enums'][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema['Enums']
    ? DefaultSchema['Enums'][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    keyof DefaultSchema['CompositeTypes'] | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions['schema']]['CompositeTypes']
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions['schema']]['CompositeTypes'][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema['CompositeTypes']
    ? DefaultSchema['CompositeTypes'][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      booking_status: ['pending', 'confirmed', 'cancelled', 'completed', 'no_show'],
      invoice_status: ['draft', 'issued', 'paid', 'void'],
      order_status: ['pending', 'confirmed', 'fulfilled', 'cancelled', 'refunded'],
      payment_status: ['unpaid', 'partially_paid', 'paid', 'refunded'],
      product_status: ['draft', 'active', 'archived'],
      resource_kind: ['staff', 'room', 'equipment'],
      tenant_role: ['owner', 'admin', 'member', 'viewer'],
    },
  },
} as const
