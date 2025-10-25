package cms1.cms.repository;

import cms1.cms.entity.FeeRecord;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface FeeRecordRepository extends JpaRepository<FeeRecord, Long> {
    // Additional query methods can be added here if needed
}
