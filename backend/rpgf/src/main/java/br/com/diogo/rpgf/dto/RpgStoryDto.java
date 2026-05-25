package br.com.diogo.rpgf.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

import java.time.LocalDate;

public record RpgStoryDto(
        @NotBlank
        String campaignTitle,

        @NotNull
        Integer sessionNumber,

        @NotNull
        LocalDate gameDate,

        @NotBlank
        String summary
) {
}
