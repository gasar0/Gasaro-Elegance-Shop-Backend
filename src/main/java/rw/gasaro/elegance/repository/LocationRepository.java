package rw.gasaro.elegance.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import rw.gasaro.elegance.model.Location;

import java.util.List;
import java.util.UUID;

@Repository
public interface LocationRepository extends JpaRepository<Location, UUID> {
    
    // Find locations by province name
    List<Location> findByProvince(String province);
    
    // Find locations by province code
    List<Location> findByProvinceCode(String provinceCode);
    
    // Check if location exists by province and district
    Boolean existsByProvinceAndDistrict(String province, String district);
    
    // Find by district
    List<Location> findByDistrict(String district);
    
    // Find by sector
    List<Location> findBySector(String sector);
}