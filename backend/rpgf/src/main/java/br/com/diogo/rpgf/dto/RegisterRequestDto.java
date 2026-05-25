package br.com.diogo.rpgf.dto;

import lombok.*;

@Builder
public record RegisterRequestDto(String name, String email, String password) {
}
