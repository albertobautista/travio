
export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[]

export type Database = {
  
  "graphql_public": {
          Tables: {
            [_ in never]: never
          }
          Views: {
            [_ in never]: never
          }
          Functions: {
            "graphql":
{ Args: { "extensions"?: Json,"operationName"?: string,"query"?: string,"variables"?: Json }; Returns: Json
                           }
          }
          Enums: {
            [_ in never]: never
          }
          CompositeTypes: {
            [_ in never]: never
          }
        },"public": {
          Tables: {
            "accommodation_participants": {
                  Row: {
                    "accommodation_id": string,"created_at": string,"traveler_id": string,"trip_id": string
                  }
                  Insert: {
                    "accommodation_id": string,"created_at"?: string,"traveler_id": string,"trip_id": string
                  }
                  Update: {
                    "accommodation_id"?: string,"created_at"?: string,"traveler_id"?: string,"trip_id"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "accommodation_participants_trip_id_accommodation_id_fkey"
      columns: ["trip_id","accommodation_id"]
isOneToOne: false
      referencedRelation: "accommodations"
      referencedColumns: ["trip_id","id"]
    },{
      foreignKeyName: "accommodation_participants_trip_id_traveler_id_fkey"
      columns: ["trip_id","traveler_id"]
isOneToOne: false
      referencedRelation: "travelers"
      referencedColumns: ["trip_id","id"]
    }
                  ]
                },"accommodations": {
                  Row: {
                    "address": string | null,"booking_ref": string | null,"booking_status": string,"booking_url": string | null,"check_in_at": string,"check_out_at": string,"cost_amount": number | null,"cost_currency": string | null,"created_at": string,"created_by": string | null,"favorite": boolean,"google_place_id": string | null,"id": string,"lat": number | null,"lng": number | null,"name": string,"notes": string | null,"timezone": string,"trip_id": string,"trip_stop_id": string | null,"updated_at": string
                  }
                  Insert: {
                    "address"?: string | null,"booking_ref"?: string | null,"booking_status"?: string,"booking_url"?: string | null,"check_in_at": string,"check_out_at": string,"cost_amount"?: number | null,"cost_currency"?: string | null,"created_at"?: string,"created_by"?: string | null,"favorite"?: boolean,"google_place_id"?: string | null,"id"?: string,"lat"?: number | null,"lng"?: number | null,"name": string,"notes"?: string | null,"timezone": string,"trip_id": string,"trip_stop_id"?: string | null,"updated_at"?: string
                  }
                  Update: {
                    "address"?: string | null,"booking_ref"?: string | null,"booking_status"?: string,"booking_url"?: string | null,"check_in_at"?: string,"check_out_at"?: string,"cost_amount"?: number | null,"cost_currency"?: string | null,"created_at"?: string,"created_by"?: string | null,"favorite"?: boolean,"google_place_id"?: string | null,"id"?: string,"lat"?: number | null,"lng"?: number | null,"name"?: string,"notes"?: string | null,"timezone"?: string,"trip_id"?: string,"trip_stop_id"?: string | null,"updated_at"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "accommodations_created_by_fkey"
      columns: ["created_by"]
isOneToOne: false
      referencedRelation: "profiles"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "accommodations_stop_same_trip"
      columns: ["trip_id","trip_stop_id"]
isOneToOne: false
      referencedRelation: "trip_stops"
      referencedColumns: ["trip_id","id"]
    },{
      foreignKeyName: "accommodations_trip_id_fkey"
      columns: ["trip_id"]
isOneToOne: false
      referencedRelation: "trips"
      referencedColumns: ["id"]
    }
                  ]
                },"activities": {
                  Row: {
                    "address": string | null,"booking_status": string,"category": string,"cost_amount": number | null,"cost_currency": string | null,"created_at": string,"created_by": string | null,"duration_minutes": number,"external_url": string | null,"google_place_id": string | null,"id": string,"lat": number | null,"lng": number | null,"location_name": string | null,"notes": string | null,"reservation_ref": string | null,"saved_place_id": string | null,"starts_at": string,"timezone": string,"title": string,"travel_mode": string | null,"trip_id": string,"trip_stop_id": string | null,"updated_at": string
                  }
                  Insert: {
                    "address"?: string | null,"booking_status"?: string,"category"?: string,"cost_amount"?: number | null,"cost_currency"?: string | null,"created_at"?: string,"created_by"?: string | null,"duration_minutes": number,"external_url"?: string | null,"google_place_id"?: string | null,"id"?: string,"lat"?: number | null,"lng"?: number | null,"location_name"?: string | null,"notes"?: string | null,"reservation_ref"?: string | null,"saved_place_id"?: string | null,"starts_at": string,"timezone": string,"title": string,"travel_mode"?: string | null,"trip_id": string,"trip_stop_id"?: string | null,"updated_at"?: string
                  }
                  Update: {
                    "address"?: string | null,"booking_status"?: string,"category"?: string,"cost_amount"?: number | null,"cost_currency"?: string | null,"created_at"?: string,"created_by"?: string | null,"duration_minutes"?: number,"external_url"?: string | null,"google_place_id"?: string | null,"id"?: string,"lat"?: number | null,"lng"?: number | null,"location_name"?: string | null,"notes"?: string | null,"reservation_ref"?: string | null,"saved_place_id"?: string | null,"starts_at"?: string,"timezone"?: string,"title"?: string,"travel_mode"?: string | null,"trip_id"?: string,"trip_stop_id"?: string | null,"updated_at"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "activities_created_by_fkey"
      columns: ["created_by"]
isOneToOne: false
      referencedRelation: "profiles"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "activities_saved_place_same_trip"
      columns: ["trip_id","saved_place_id"]
isOneToOne: false
      referencedRelation: "saved_places"
      referencedColumns: ["trip_id","id"]
    },{
      foreignKeyName: "activities_stop_same_trip"
      columns: ["trip_id","trip_stop_id"]
isOneToOne: false
      referencedRelation: "trip_stops"
      referencedColumns: ["trip_id","id"]
    },{
      foreignKeyName: "activities_trip_id_fkey"
      columns: ["trip_id"]
isOneToOne: false
      referencedRelation: "trips"
      referencedColumns: ["id"]
    }
                  ]
                },"activity_participants": {
                  Row: {
                    "activity_id": string,"created_at": string,"traveler_id": string,"trip_id": string
                  }
                  Insert: {
                    "activity_id": string,"created_at"?: string,"traveler_id": string,"trip_id": string
                  }
                  Update: {
                    "activity_id"?: string,"created_at"?: string,"traveler_id"?: string,"trip_id"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "activity_participants_trip_id_activity_id_fkey"
      columns: ["trip_id","activity_id"]
isOneToOne: false
      referencedRelation: "activities"
      referencedColumns: ["trip_id","id"]
    },{
      foreignKeyName: "activity_participants_trip_id_traveler_id_fkey"
      columns: ["trip_id","traveler_id"]
isOneToOne: false
      referencedRelation: "travelers"
      referencedColumns: ["trip_id","id"]
    }
                  ]
                },"ai_requests": {
                  Row: {
                    "created_at": string,"id": number,"trip_id": string,"user_id": string
                  }
                  Insert: {
                    "created_at"?: string,"id"?: never,"trip_id": string,"user_id"?: string
                  }
                  Update: {
                    "created_at"?: string,"id"?: never,"trip_id"?: string,"user_id"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "ai_requests_trip_id_fkey"
      columns: ["trip_id"]
isOneToOne: false
      referencedRelation: "trips"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "ai_requests_user_id_fkey"
      columns: ["user_id"]
isOneToOne: false
      referencedRelation: "profiles"
      referencedColumns: ["id"]
    }
                  ]
                },"expense_shares": {
                  Row: {
                    "created_at": string,"expense_id": string,"share": number | null,"traveler_id": string,"trip_id": string
                  }
                  Insert: {
                    "created_at"?: string,"expense_id": string,"share"?: number | null,"traveler_id": string,"trip_id": string
                  }
                  Update: {
                    "created_at"?: string,"expense_id"?: string,"share"?: number | null,"traveler_id"?: string,"trip_id"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "expense_shares_trip_id_expense_id_fkey"
      columns: ["trip_id","expense_id"]
isOneToOne: false
      referencedRelation: "expenses"
      referencedColumns: ["trip_id","id"]
    },{
      foreignKeyName: "expense_shares_trip_id_traveler_id_fkey"
      columns: ["trip_id","traveler_id"]
isOneToOne: false
      referencedRelation: "travelers"
      referencedColumns: ["trip_id","id"]
    }
                  ]
                },"expenses": {
                  Row: {
                    "amount": number,"category": string,"created_at": string,"created_by": string | null,"currency": string,"description": string,"id": string,"notes": string | null,"paid_by": string | null,"spent_on": string,"split_mode": string,"trip_id": string,"updated_at": string
                  }
                  Insert: {
                    "amount": number,"category"?: string,"created_at"?: string,"created_by"?: string | null,"currency": string,"description": string,"id"?: string,"notes"?: string | null,"paid_by"?: string | null,"spent_on": string,"split_mode"?: string,"trip_id": string,"updated_at"?: string
                  }
                  Update: {
                    "amount"?: number,"category"?: string,"created_at"?: string,"created_by"?: string | null,"currency"?: string,"description"?: string,"id"?: string,"notes"?: string | null,"paid_by"?: string | null,"spent_on"?: string,"split_mode"?: string,"trip_id"?: string,"updated_at"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "expenses_created_by_fkey"
      columns: ["created_by"]
isOneToOne: false
      referencedRelation: "profiles"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "expenses_paid_by_same_trip"
      columns: ["trip_id","paid_by"]
isOneToOne: false
      referencedRelation: "travelers"
      referencedColumns: ["trip_id","id"]
    },{
      foreignKeyName: "expenses_trip_id_fkey"
      columns: ["trip_id"]
isOneToOne: false
      referencedRelation: "trips"
      referencedColumns: ["id"]
    }
                  ]
                },"files": {
                  Row: {
                    "accommodation_id": string | null,"activity_id": string | null,"created_at": string,"document_type": string,"id": string,"mime_type": string,"original_name": string,"size_bytes": number,"storage_path": string,"transportation_id": string | null,"trip_id": string,"updated_at": string,"uploaded_by": string | null
                  }
                  Insert: {
                    "accommodation_id"?: string | null,"activity_id"?: string | null,"created_at"?: string,"document_type"?: string,"id"?: string,"mime_type": string,"original_name": string,"size_bytes": number,"storage_path": string,"transportation_id"?: string | null,"trip_id": string,"updated_at"?: string,"uploaded_by"?: string | null
                  }
                  Update: {
                    "accommodation_id"?: string | null,"activity_id"?: string | null,"created_at"?: string,"document_type"?: string,"id"?: string,"mime_type"?: string,"original_name"?: string,"size_bytes"?: number,"storage_path"?: string,"transportation_id"?: string | null,"trip_id"?: string,"updated_at"?: string,"uploaded_by"?: string | null
                  }
                  Relationships: [
                    {
      foreignKeyName: "files_accommodation_same_trip"
      columns: ["trip_id","accommodation_id"]
isOneToOne: false
      referencedRelation: "accommodations"
      referencedColumns: ["trip_id","id"]
    },{
      foreignKeyName: "files_activity_same_trip"
      columns: ["trip_id","activity_id"]
isOneToOne: false
      referencedRelation: "activities"
      referencedColumns: ["trip_id","id"]
    },{
      foreignKeyName: "files_transportation_same_trip"
      columns: ["trip_id","transportation_id"]
isOneToOne: false
      referencedRelation: "transportations"
      referencedColumns: ["trip_id","id"]
    },{
      foreignKeyName: "files_trip_id_fkey"
      columns: ["trip_id"]
isOneToOne: false
      referencedRelation: "trips"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "files_uploaded_by_fkey"
      columns: ["uploaded_by"]
isOneToOne: false
      referencedRelation: "profiles"
      referencedColumns: ["id"]
    }
                  ]
                },"notification_preferences": {
                  Row: {
                    "changes": string,"changes_sent_until": string | null,"created_at": string,"members": boolean,"reminders": boolean,"unsubscribe_token": string,"updated_at": string,"user_id": string
                  }
                  Insert: {
                    "changes"?: string,"changes_sent_until"?: string | null,"created_at"?: string,"members"?: boolean,"reminders"?: boolean,"unsubscribe_token"?: string,"updated_at"?: string,"user_id": string
                  }
                  Update: {
                    "changes"?: string,"changes_sent_until"?: string | null,"created_at"?: string,"members"?: boolean,"reminders"?: boolean,"unsubscribe_token"?: string,"updated_at"?: string,"user_id"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "notification_preferences_user_id_fkey"
      columns: ["user_id"]
isOneToOne: true
      referencedRelation: "profiles"
      referencedColumns: ["id"]
    }
                  ]
                },"profiles": {
                  Row: {
                    "avatar_url": string | null,"created_at": string,"display_name": string | null,"id": string,"updated_at": string
                  }
                  Insert: {
                    "avatar_url"?: string | null,"created_at"?: string,"display_name"?: string | null,"id": string,"updated_at"?: string
                  }
                  Update: {
                    "avatar_url"?: string | null,"created_at"?: string,"display_name"?: string | null,"id"?: string,"updated_at"?: string
                  }
                  Relationships: [
                    
                  ]
                },"saved_places": {
                  Row: {
                    "address": string | null,"category": string,"created_at": string,"created_by": string | null,"estimated_minutes": number | null,"external_url": string | null,"google_place_id": string | null,"id": string,"lat": number | null,"lng": number | null,"name": string,"notes": string | null,"trip_id": string,"trip_stop_id": string | null,"updated_at": string
                  }
                  Insert: {
                    "address"?: string | null,"category"?: string,"created_at"?: string,"created_by"?: string | null,"estimated_minutes"?: number | null,"external_url"?: string | null,"google_place_id"?: string | null,"id"?: string,"lat"?: number | null,"lng"?: number | null,"name": string,"notes"?: string | null,"trip_id": string,"trip_stop_id"?: string | null,"updated_at"?: string
                  }
                  Update: {
                    "address"?: string | null,"category"?: string,"created_at"?: string,"created_by"?: string | null,"estimated_minutes"?: number | null,"external_url"?: string | null,"google_place_id"?: string | null,"id"?: string,"lat"?: number | null,"lng"?: number | null,"name"?: string,"notes"?: string | null,"trip_id"?: string,"trip_stop_id"?: string | null,"updated_at"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "saved_places_created_by_fkey"
      columns: ["created_by"]
isOneToOne: false
      referencedRelation: "profiles"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "saved_places_stop_same_trip"
      columns: ["trip_id","trip_stop_id"]
isOneToOne: false
      referencedRelation: "trip_stops"
      referencedColumns: ["trip_id","id"]
    },{
      foreignKeyName: "saved_places_trip_id_fkey"
      columns: ["trip_id"]
isOneToOne: false
      referencedRelation: "trips"
      referencedColumns: ["id"]
    }
                  ]
                },"settlements": {
                  Row: {
                    "amount": number,"created_at": string,"created_by": string | null,"currency": string,"from_traveler": string,"id": string,"paid_on": string,"to_traveler": string,"trip_id": string
                  }
                  Insert: {
                    "amount": number,"created_at"?: string,"created_by"?: string | null,"currency": string,"from_traveler": string,"id"?: string,"paid_on"?: string,"to_traveler": string,"trip_id": string
                  }
                  Update: {
                    "amount"?: number,"created_at"?: string,"created_by"?: string | null,"currency"?: string,"from_traveler"?: string,"id"?: string,"paid_on"?: string,"to_traveler"?: string,"trip_id"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "settlements_created_by_fkey"
      columns: ["created_by"]
isOneToOne: false
      referencedRelation: "profiles"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "settlements_trip_id_fkey"
      columns: ["trip_id"]
isOneToOne: false
      referencedRelation: "trips"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "settlements_trip_id_from_traveler_fkey"
      columns: ["trip_id","from_traveler"]
isOneToOne: false
      referencedRelation: "travelers"
      referencedColumns: ["trip_id","id"]
    },{
      foreignKeyName: "settlements_trip_id_to_traveler_fkey"
      columns: ["trip_id","to_traveler"]
isOneToOne: false
      referencedRelation: "travelers"
      referencedColumns: ["trip_id","id"]
    }
                  ]
                },"transportation_participants": {
                  Row: {
                    "created_at": string,"seat": string | null,"transportation_id": string,"traveler_id": string,"trip_id": string
                  }
                  Insert: {
                    "created_at"?: string,"seat"?: string | null,"transportation_id": string,"traveler_id": string,"trip_id": string
                  }
                  Update: {
                    "created_at"?: string,"seat"?: string | null,"transportation_id"?: string,"traveler_id"?: string,"trip_id"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "transportation_participants_trip_id_transportation_id_fkey"
      columns: ["trip_id","transportation_id"]
isOneToOne: false
      referencedRelation: "transportations"
      referencedColumns: ["trip_id","id"]
    },{
      foreignKeyName: "transportation_participants_trip_id_traveler_id_fkey"
      columns: ["trip_id","traveler_id"]
isOneToOne: false
      referencedRelation: "travelers"
      referencedColumns: ["trip_id","id"]
    }
                  ]
                },"transportations": {
                  Row: {
                    "arrival_detail": string | null,"arrives_at": string,"arrives_timezone": string,"booking_ref": string | null,"booking_status": string,"booking_url": string | null,"carrier": string | null,"cost_amount": number | null,"cost_currency": string | null,"created_at": string,"created_by": string | null,"favorite": boolean,"seat_layout": string | null,"departs_at": string,"departs_timezone": string,"departure_detail": string | null,"destination_name": string,"destination_place_id": string | null,"id": string,"notes": string | null,"origin_name": string,"origin_place_id": string | null,"service_number": string | null,"trip_id": string,"type": string,"updated_at": string
                  }
                  Insert: {
                    "arrival_detail"?: string | null,"arrives_at": string,"arrives_timezone": string,"booking_ref"?: string | null,"booking_status"?: string,"booking_url"?: string | null,"carrier"?: string | null,"cost_amount"?: number | null,"cost_currency"?: string | null,"created_at"?: string,"created_by"?: string | null,"favorite"?: boolean,"seat_layout"?: string | null,"departs_at": string,"departs_timezone": string,"departure_detail"?: string | null,"destination_name": string,"destination_place_id"?: string | null,"id"?: string,"notes"?: string | null,"origin_name": string,"origin_place_id"?: string | null,"service_number"?: string | null,"trip_id": string,"type"?: string,"updated_at"?: string
                  }
                  Update: {
                    "arrival_detail"?: string | null,"arrives_at"?: string,"arrives_timezone"?: string,"booking_ref"?: string | null,"booking_status"?: string,"booking_url"?: string | null,"carrier"?: string | null,"cost_amount"?: number | null,"cost_currency"?: string | null,"created_at"?: string,"created_by"?: string | null,"favorite"?: boolean,"seat_layout"?: string | null,"departs_at"?: string,"departs_timezone"?: string,"departure_detail"?: string | null,"destination_name"?: string,"destination_place_id"?: string | null,"id"?: string,"notes"?: string | null,"origin_name"?: string,"origin_place_id"?: string | null,"service_number"?: string | null,"trip_id"?: string,"type"?: string,"updated_at"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "transportations_created_by_fkey"
      columns: ["created_by"]
isOneToOne: false
      referencedRelation: "profiles"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "transportations_trip_id_fkey"
      columns: ["trip_id"]
isOneToOne: false
      referencedRelation: "trips"
      referencedColumns: ["id"]
    }
                  ]
                },"travelers": {
                  Row: {
                    "color": string,"created_at": string,"created_by": string | null,"id": string,"name": string,"trip_id": string,"updated_at": string,"user_id": string | null
                  }
                  Insert: {
                    "color"?: string,"created_at"?: string,"created_by"?: string | null,"id"?: string,"name": string,"trip_id": string,"updated_at"?: string,"user_id"?: string | null
                  }
                  Update: {
                    "color"?: string,"created_at"?: string,"created_by"?: string | null,"id"?: string,"name"?: string,"trip_id"?: string,"updated_at"?: string,"user_id"?: string | null
                  }
                  Relationships: [
                    {
      foreignKeyName: "travelers_created_by_fkey"
      columns: ["created_by"]
isOneToOne: false
      referencedRelation: "profiles"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "travelers_trip_id_fkey"
      columns: ["trip_id"]
isOneToOne: false
      referencedRelation: "trips"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "travelers_user_id_fkey"
      columns: ["user_id"]
isOneToOne: false
      referencedRelation: "profiles"
      referencedColumns: ["id"]
    }
                  ]
                },"trip_events": {
                  Row: {
                    "action": string,"actor_id": string,"created_at": string,"detail": NonNullable<Json>,"entity": string,"entity_id": string,"id": number,"trip_id": string
                  }
                  Insert: {
                    "action": string,"actor_id": string,"created_at"?: string,"detail"?: NonNullable<Json>,"entity": string,"entity_id": string,"id"?: never,"trip_id": string
                  }
                  Update: {
                    "action"?: string,"actor_id"?: string,"created_at"?: string,"detail"?: NonNullable<Json>,"entity"?: string,"entity_id"?: string,"id"?: never,"trip_id"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "trip_events_actor_id_fkey"
      columns: ["actor_id"]
isOneToOne: false
      referencedRelation: "profiles"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "trip_events_trip_id_fkey"
      columns: ["trip_id"]
isOneToOne: false
      referencedRelation: "trips"
      referencedColumns: ["id"]
    }
                  ]
                },"trip_exchange_rates": {
                  Row: {
                    "created_at": string,"currency": string,"rate": number,"trip_id": string,"updated_at": string,"updated_by": string | null
                  }
                  Insert: {
                    "created_at"?: string,"currency": string,"rate": number,"trip_id": string,"updated_at"?: string,"updated_by"?: string | null
                  }
                  Update: {
                    "created_at"?: string,"currency"?: string,"rate"?: number,"trip_id"?: string,"updated_at"?: string,"updated_by"?: string | null
                  }
                  Relationships: [
                    {
      foreignKeyName: "trip_exchange_rates_trip_id_fkey"
      columns: ["trip_id"]
isOneToOne: false
      referencedRelation: "trips"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "trip_exchange_rates_updated_by_fkey"
      columns: ["updated_by"]
isOneToOne: false
      referencedRelation: "profiles"
      referencedColumns: ["id"]
    }
                  ]
                },"trip_group_links": {
                  Row: {
                    "created_at": string,"created_by": string | null,"expires_at": string,"id": string,"max_members": number | null,"token_hash": string,"trip_id": string,"updated_at": string
                  }
                  Insert: {
                    "created_at"?: string,"created_by"?: string | null,"expires_at": string,"id"?: string,"max_members"?: number | null,"token_hash": string,"trip_id": string,"updated_at"?: string
                  }
                  Update: {
                    "created_at"?: string,"created_by"?: string | null,"expires_at"?: string,"id"?: string,"max_members"?: number | null,"token_hash"?: string,"trip_id"?: string,"updated_at"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "trip_group_links_created_by_fkey"
      columns: ["created_by"]
isOneToOne: false
      referencedRelation: "profiles"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "trip_group_links_trip_id_fkey"
      columns: ["trip_id"]
isOneToOne: true
      referencedRelation: "trips"
      referencedColumns: ["id"]
    }
                  ]
                },"trip_invitations": {
                  Row: {
                    "accepted_at": string | null,"accepted_by": string | null,"adds_traveler": boolean,"created_at": string,"created_by": string | null,"email": string | null,"expires_at": string,"id": string,"role": string,"token_hash": string,"traveler_id": string | null,"trip_id": string,"updated_at": string
                  }
                  Insert: {
                    "accepted_at"?: string | null,"accepted_by"?: string | null,"adds_traveler"?: boolean,"created_at"?: string,"created_by"?: string | null,"email"?: string | null,"expires_at"?: string,"id"?: string,"role": string,"token_hash": string,"traveler_id"?: string | null,"trip_id": string,"updated_at"?: string
                  }
                  Update: {
                    "accepted_at"?: string | null,"accepted_by"?: string | null,"adds_traveler"?: boolean,"created_at"?: string,"created_by"?: string | null,"email"?: string | null,"expires_at"?: string,"id"?: string,"role"?: string,"token_hash"?: string,"traveler_id"?: string | null,"trip_id"?: string,"updated_at"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "trip_invitations_accepted_by_fkey"
      columns: ["accepted_by"]
isOneToOne: false
      referencedRelation: "profiles"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "trip_invitations_created_by_fkey"
      columns: ["created_by"]
isOneToOne: false
      referencedRelation: "profiles"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "trip_invitations_trip_id_fkey"
      columns: ["trip_id"]
isOneToOne: false
      referencedRelation: "trips"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "trip_invitations_trip_id_traveler_id_fkey"
      columns: ["trip_id","traveler_id"]
isOneToOne: false
      referencedRelation: "travelers"
      referencedColumns: ["trip_id","id"]
    }
                  ]
                },"trip_join_requests": {
                  Row: {
                    "avatar_url": string | null,"created_at": string,"decided_at": string | null,"decided_by": string | null,"email": string | null,"id": string,"link_id": string | null,"name": string,"status": string,"trip_id": string,"updated_at": string,"user_id": string
                  }
                  Insert: {
                    "avatar_url"?: string | null,"created_at"?: string,"decided_at"?: string | null,"decided_by"?: string | null,"email"?: string | null,"id"?: string,"link_id"?: string | null,"name": string,"status"?: string,"trip_id": string,"updated_at"?: string,"user_id": string
                  }
                  Update: {
                    "avatar_url"?: string | null,"created_at"?: string,"decided_at"?: string | null,"decided_by"?: string | null,"email"?: string | null,"id"?: string,"link_id"?: string | null,"name"?: string,"status"?: string,"trip_id"?: string,"updated_at"?: string,"user_id"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "trip_join_requests_decided_by_fkey"
      columns: ["decided_by"]
isOneToOne: false
      referencedRelation: "profiles"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "trip_join_requests_trip_id_fkey"
      columns: ["trip_id"]
isOneToOne: false
      referencedRelation: "trips"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "trip_join_requests_trip_id_link_id_fkey"
      columns: ["trip_id","link_id"]
isOneToOne: false
      referencedRelation: "trip_group_links"
      referencedColumns: ["trip_id","id"]
    },{
      foreignKeyName: "trip_join_requests_user_id_fkey"
      columns: ["user_id"]
isOneToOne: false
      referencedRelation: "profiles"
      referencedColumns: ["id"]
    }
                  ]
                },"trip_members": {
                  Row: {
                    "created_at": string,"permissions": (string)[],"role": string,"trip_id": string,"updated_at": string,"user_id": string
                  }
                  Insert: {
                    "created_at"?: string,"permissions"?: (string)[],"role": string,"trip_id": string,"updated_at"?: string,"user_id": string
                  }
                  Update: {
                    "created_at"?: string,"permissions"?: (string)[],"role"?: string,"trip_id"?: string,"updated_at"?: string,"user_id"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "trip_members_trip_id_fkey"
      columns: ["trip_id"]
isOneToOne: false
      referencedRelation: "trips"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "trip_members_user_id_fkey"
      columns: ["user_id"]
isOneToOne: false
      referencedRelation: "profiles"
      referencedColumns: ["id"]
    }
                  ]
                },"trip_reminders_sent": {
                  Row: {
                    "sent_at": string,"start_date": string,"trip_id": string,"user_id": string
                  }
                  Insert: {
                    "sent_at"?: string,"start_date": string,"trip_id": string,"user_id": string
                  }
                  Update: {
                    "sent_at"?: string,"start_date"?: string,"trip_id"?: string,"user_id"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "trip_reminders_sent_trip_id_fkey"
      columns: ["trip_id"]
isOneToOne: false
      referencedRelation: "trips"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "trip_reminders_sent_user_id_fkey"
      columns: ["user_id"]
isOneToOne: false
      referencedRelation: "profiles"
      referencedColumns: ["id"]
    }
                  ]
                },"trip_stops": {
                  Row: {
                    "arrives_on": string | null,"created_at": string,"created_by": string | null,"departs_on": string | null,"google_place_id": string | null,"id": string,"kind": string,"lat": number | null,"lng": number | null,"name": string,"notes": string | null,"position": number,"timezone": string,"trip_id": string,"updated_at": string
                  }
                  Insert: {
                    "arrives_on"?: string | null,"created_at"?: string,"created_by"?: string | null,"departs_on"?: string | null,"google_place_id"?: string | null,"id"?: string,"kind"?: string,"lat"?: number | null,"lng"?: number | null,"name": string,"notes"?: string | null,"position"?: number,"timezone": string,"trip_id": string,"updated_at"?: string
                  }
                  Update: {
                    "arrives_on"?: string | null,"created_at"?: string,"created_by"?: string | null,"departs_on"?: string | null,"google_place_id"?: string | null,"id"?: string,"kind"?: string,"lat"?: number | null,"lng"?: number | null,"name"?: string,"notes"?: string | null,"position"?: number,"timezone"?: string,"trip_id"?: string,"updated_at"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "trip_stops_created_by_fkey"
      columns: ["created_by"]
isOneToOne: false
      referencedRelation: "profiles"
      referencedColumns: ["id"]
    },{
      foreignKeyName: "trip_stops_trip_id_fkey"
      columns: ["trip_id"]
isOneToOne: false
      referencedRelation: "trips"
      referencedColumns: ["id"]
    }
                  ]
                },"trips": {
                  Row: {
                    "ai_enabled": boolean,"budget_amount": number | null,"cover_image_path": string | null,"created_at": string,"created_by": string | null,"currency": string,"description": string | null,"end_date": string | null,"id": string,"name": string,"share_code": string,"simplify_debts": boolean,"start_date": string | null,"updated_at": string
                  }
                  Insert: {
                    "ai_enabled"?: boolean,"budget_amount"?: number | null,"cover_image_path"?: string | null,"created_at"?: string,"created_by"?: string | null,"currency"?: string,"description"?: string | null,"end_date"?: string | null,"id"?: string,"name": string,"share_code"?: string,"simplify_debts"?: boolean,"start_date"?: string | null,"updated_at"?: string
                  }
                  Update: {
                    "ai_enabled"?: boolean,"budget_amount"?: number | null,"cover_image_path"?: string | null,"created_at"?: string,"created_by"?: string | null,"currency"?: string,"description"?: string | null,"end_date"?: string | null,"id"?: string,"name"?: string,"share_code"?: string,"simplify_debts"?: boolean,"start_date"?: string | null,"updated_at"?: string
                  }
                  Relationships: [
                    {
      foreignKeyName: "trips_created_by_fkey"
      columns: ["created_by"]
isOneToOne: false
      referencedRelation: "profiles"
      referencedColumns: ["id"]
    }
                  ]
                }
          }
          Views: {
            [_ in never]: never
          }
          Functions: {
            "accept_trip_invitation":
{ Args: { "p_token": string }; Returns: Json
                           },
"can_change_expense":
{ Args: { "p_expense_id": string }; Returns: boolean
                           },
"can_edit_trip":
{ Args: { "p_trip_id": string }; Returns: boolean
                           },
"claim_ai_request":
{ Args: { "p_trip_id": string }; Returns: number
                           },
"create_trip_group_link":
{ Args: { "p_days"?: number,"p_max_members"?: number,"p_trip_id": string }; Returns: Json
                           },
"create_trip_invitation":
{ Args: { "p_adds_traveler"?: boolean,"p_email"?: string,"p_role": string,"p_traveler_id"?: string,"p_trip_id": string }; Returns: Json
                           },
"decide_join_request":
{ Args: { "p_adds_traveler"?: boolean,"p_approve": boolean,"p_request_id": string,"p_role"?: string,"p_traveler_id"?: string }; Returns: Json
                           },
"get_trip_group_link":
{ Args: { "p_token": string }; Returns: Json
                           },
"get_trip_invitation":
{ Args: { "p_token": string }; Returns: Json
                           },
"get_trip_share_preview":
{ Args: { "p_code": string }; Returns: Json
                           },
"group_link_approved_count":
{ Args: { "p_link_id": string }; Returns: number
                           },
"has_trip_permission":
{ Args: { "p_permission": string,"p_trip_id": string }; Returns: boolean
                           },
"invitation_token_hash":
{ Args: { "p_token": string }; Returns: string
                           },
"is_trip_member":
{ Args: { "p_trip_id": string }; Returns: boolean
                           },
"is_valid_timezone":
{ Args: { "p_timezone": string }; Returns: boolean
                           },
"link_traveler_to_account":
{ Args: { "p_email": string,"p_role"?: string,"p_traveler_id": string }; Returns: Json
                           },
"my_trip_permissions":
{ Args: { "p_trip_id": string }; Returns: (string)[]
                           },
"move_trip_stop":
{ Args: { "p_direction": number,"p_stop_id": string }; Returns: undefined
                           },
"new_share_code":
{ Args: Record<PropertyKey, never>; Returns: string
                           },
"reorder_trip_stops":
{ Args: { "p_stop_ids": string[],"p_trip_id": string }; Returns: undefined
                           },
"request_notification_run":
{ Args: Record<PropertyKey, never>; Returns: undefined
                           },
"request_to_join_trip":
{ Args: { "p_token": string }; Returns: Json
                           },
"set_accommodation_participants":
{ Args: { "p_accommodation_id": string,"p_traveler_ids": (string)[] }; Returns: undefined
                           },
"set_activity_participants":
{ Args: { "p_activity_id": string,"p_traveler_ids": (string)[] }; Returns: undefined
                           },
"set_expense_shares":
{ Args: { "p_expense_id": string,"p_mode": string,"p_shares": Json }; Returns: undefined
                           },
"set_transportation_participants":
{ Args: { "p_transportation_id": string,"p_travelers": Json }; Returns: undefined
                           },
"shares_trip_with":
{ Args: { "p_user_id": string }; Returns: boolean
                           },
"transfer_trip_ownership":
{ Args: { "p_new_owner_id": string,"p_trip_id": string }; Returns: undefined
                           },
"trip_id_from_storage_path":
{ Args: { "p_name": string }; Returns: string
                           },
"trip_preview":
{ Args: { "p_trip_id": string }; Returns: Json
                           },
"trip_role":
{ Args: { "p_trip_id": string }; Returns: string
                           }
          }
          Enums: {
            [_ in never]: never
          }
          CompositeTypes: {
            [_ in never]: never
          }
        }
}

type DatabaseWithoutInternals = Omit<Database, '__InternalSupabase'>

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never
> = DefaultSchemaTableNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
  ? (DefaultSchema["Tables"] & DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
      Row: infer R
    }
    ? R
    : never
  : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never
> = DefaultSchemaTableNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
  ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
      Insert: infer I
    }
    ? I
    : never
  : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never
> = DefaultSchemaTableNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
  ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
      Update: infer U
    }
    ? U
    : never
  : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never
> = DefaultSchemaEnumNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
  ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
  : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never
> = PublicCompositeTypeNameOrOptions extends { schema: keyof DatabaseWithoutInternals }
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
  ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
  : never

export const Constants = {
  "graphql_public": {
          Enums: {
            
          }
        },"public": {
          Enums: {
            
          }
        }
} as const

