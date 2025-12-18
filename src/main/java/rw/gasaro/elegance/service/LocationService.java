package rw.gasaro.elegance.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import rw.gasaro.elegance.model.Location;
import rw.gasaro.elegance.repository.LocationRepository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Service
public class LocationService {
    
    @Autowired
    private LocationRepository locationRepository;
    
    // CREATE
    public String saveLocation(Location location) {
        if (locationRepository.existsByProvinceAndDistrict(location.getProvince(), location.getDistrict())) {
            return "Location with this province and district already exists";
        } else {
            locationRepository.save(location);
            return "Location saved successfully";
        }
    }
    
    // READ ALL
    public List<Location> getAllLocations() {
        return locationRepository.findAll();
    }
    
    // READ BY ID
    public Optional<Location> getLocationById(UUID id) {
        return locationRepository.findById(id);
    }
    
    // READ BY PROVINCE
    public List<Location> getLocationsByProvince(String province) {
        return locationRepository.findByProvince(province);
    }
    
    // READ BY PROVINCE CODE
    public List<Location> getLocationsByProvinceCode(String provinceCode) {
        return locationRepository.findByProvinceCode(provinceCode);
    }
    
    // UPDATE
    public String updateLocation(UUID id, Location updatedLocation) {
        Optional<Location> existingLocation = locationRepository.findById(id);
        
        if (existingLocation.isPresent()) {
            Location location = existingLocation.get();
            location.setProvince(updatedLocation.getProvince());
            location.setProvinceCode(updatedLocation.getProvinceCode());
            location.setDistrict(updatedLocation.getDistrict());
            location.setSector(updatedLocation.getSector());
            location.setCell(updatedLocation.getCell());
            location.setVillage(updatedLocation.getVillage());
            
            locationRepository.save(location);
            return "Location updated successfully";
        } else {
            return "Location not found";
        }
    }
    
    // DELETE
    public String deleteLocation(UUID id) {
        if (locationRepository.existsById(id)) {
            locationRepository.deleteById(id);
            return "Location deleted successfully";
        } else {
            return "Location not found";
        }
    }
}