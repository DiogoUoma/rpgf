package br.com.diogo.rpgf.database.entity;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDate;

@Entity
@Table(name = "rpg_story")
@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class RpgStoryEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "campaing_title", nullable = false)
    private String campaingTitle;

    @Column(name = "session_number", nullable = false)
    private Integer sessionNumber;

    @Column(name = "game_date", nullable = false)
    private LocalDate gameDate;

    @Column(nullable = true, columnDefinition = "TEXT")
    private String summary;

    @ManyToOne
    @JoinColumn(name = "user_id", nullable = false)
    private UserEntity user;



}
