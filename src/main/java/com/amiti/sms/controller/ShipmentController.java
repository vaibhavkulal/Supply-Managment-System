package com.amiti.sms.controller;

import com.amiti.sms.entity.Shipment;
import com.amiti.sms.repository.ShipmentRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/shipments")
@CrossOrigin(origins = "http://localhost:3333") // allow Stencil frontend
public class ShipmentController {

    private final ShipmentRepository shipmentRepository;

    public ShipmentController(ShipmentRepository shipmentRepository) {
        this.shipmentRepository = shipmentRepository;
    }

    // GET all shipments
    @GetMapping
    public List<Shipment> getAllShipments() {
        return shipmentRepository.findAll();
    }

    // GET shipment by ID
    @GetMapping("/{id}")
    public ResponseEntity<Shipment> getShipment(@PathVariable Long id) {
        Optional<Shipment> shipment = shipmentRepository.findById(id);
        return shipment.map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

    // PUT update shipment
    @PutMapping("/{id}")
    public ResponseEntity<Shipment> updateShipment(@PathVariable Long id, @RequestBody Shipment updatedShipment) {
        return shipmentRepository.findById(id).map(shipment -> {
            shipment.setShipmentNo(updatedShipment.getShipmentNo());
            shipment.setStatus(updatedShipment.getStatus());
            shipment.setTotalQuantity(updatedShipment.getTotalQuantity());
            shipment.setTotalWeight(updatedShipment.getTotalWeight());
            shipment.setShipmentName(updatedShipment.getShipmentName());
            shipment.setReceivedFromCompany(updatedShipment.getReceivedFromCompany());
            shipment.setCreatedBy(updatedShipment.getCreatedBy());
            shipment.setCreatedAt(updatedShipment.getCreatedAt());
            shipment.setPrice(updatedShipment.getPrice());
            shipmentRepository.save(shipment);
            return ResponseEntity.ok(shipment);
        }).orElseGet(() -> ResponseEntity.notFound().build());
    }

    // DELETE shipment
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteShipment(@PathVariable Long id) {
        if (shipmentRepository.existsById(id)) {
            shipmentRepository.deleteById(id);
            return ResponseEntity.noContent().build();
        }
        return ResponseEntity.notFound().build();
    }
}
