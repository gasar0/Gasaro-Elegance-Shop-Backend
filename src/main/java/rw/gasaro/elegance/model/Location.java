package rw.gasaro.elegance.model;

import jakarta.persistence.*;
import java.util.UUID;

@Entity
@Table(name = "location")
public class Location {
    
    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;
    
    @Column(nullable = false)
    private String province;
    
    @Column(nullable = false)
    private String provinceCode;
    
    @Column(nullable = false)
    private String district;
    
    @Column(nullable = false)
    private String sector;
    
    @Column(nullable = false)
    private String cell;
    
    @Column(nullable = false)
    private String village;
    
    // One-to-One relationship with User
    @OneToOne(mappedBy = "location")
    private User user;
    
    // Constructors
    public Location() {
    }
    
    public Location(String province, String provinceCode, String district, String sector, String cell, String village) {
        this.province = province;
        this.provinceCode = provinceCode;
        this.district = district;
        this.sector = sector;
        this.cell = cell;
        this.village = village;
    }
    
    // Getters and Setters
    public UUID getId() {
        return id;
    }
    
    public void setId(UUID id) {
        this.id = id;
    }
    
    public String getProvince() {
        return province;
    }
    
    public void setProvince(String province) {
        this.province = province;
    }
    
    public String getProvinceCode() {
        return provinceCode;
    }
    
    public void setProvinceCode(String provinceCode) {
        this.provinceCode = provinceCode;
    }
    
    public String getDistrict() {
        return district;
    }
    
    public void setDistrict(String district) {
        this.district = district;
    }
    
    public String getSector() {
        return sector;
    }
    
    public void setSector(String sector) {
        this.sector = sector;
    }
    
    public String getCell() {
        return cell;
    }
    
    public void setCell(String cell) {
        this.cell = cell;
    }
    
    public String getVillage() {
        return village;
    }
    
    public void setVillage(String village) {
        this.village = village;
    }
    
    public User getUser() {
        return user;
    }
    
    public void setUser(User user) {
        this.user = user;
    }
}