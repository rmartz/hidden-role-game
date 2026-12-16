"use client";

import {
  Field,
  FieldContent,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldTitle,
} from "@/components/ui/field";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { ShowRolesInPlay } from "@/lib/types";

import { SHOW_ROLES_IN_PLAY_PICKER_COPY } from "./ShowRolesInPlayPicker.copy";

/** Display order of the options, least to most revealing. */
const SHOW_ROLES_IN_PLAY_ORDER = [
  ShowRolesInPlay.None,
  ShowRolesInPlay.ConfiguredOnly,
  ShowRolesInPlay.AssignedRolesOnly,
  ShowRolesInPlay.RoleAndCount,
] as const;

interface ShowRolesInPlayPickerProps {
  value: ShowRolesInPlay;
  disabled?: boolean;
  onChange?: (value: ShowRolesInPlay) => void;
}

export function ShowRolesInPlayPicker({
  value,
  disabled,
  onChange,
}: ShowRolesInPlayPickerProps) {
  return (
    <div className="space-y-1">
      <Label>{SHOW_ROLES_IN_PLAY_PICKER_COPY.label}</Label>
      <RadioGroup
        value={value}
        disabled={disabled}
        onValueChange={(v) => {
          onChange?.(v as ShowRolesInPlay);
        }}
      >
        <FieldGroup className="gap-1.5">
          {SHOW_ROLES_IN_PLAY_ORDER.map((option) => (
            <FieldLabel key={option} htmlFor={option}>
              <Field orientation="horizontal">
                <FieldContent>
                  <FieldTitle>
                    {SHOW_ROLES_IN_PLAY_PICKER_COPY.options[option].title}
                  </FieldTitle>
                  {option === value && (
                    <FieldDescription>
                      {
                        SHOW_ROLES_IN_PLAY_PICKER_COPY.options[option]
                          .description
                      }
                    </FieldDescription>
                  )}
                </FieldContent>
                <RadioGroupItem value={option} id={option} />
              </Field>
            </FieldLabel>
          ))}
        </FieldGroup>
      </RadioGroup>
    </div>
  );
}
