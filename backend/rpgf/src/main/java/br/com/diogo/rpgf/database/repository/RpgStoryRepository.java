package br.com.diogo.rpgf.database.repository;

import br.com.diogo.rpgf.database.entity.RpgStoryEntity;
import br.com.diogo.rpgf.database.entity.UserEntity;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface RpgStoryRepository extends JpaRepository<RpgStoryEntity, Long> {

    List<RpgStoryEntity> findByUser(UserEntity user);

}
