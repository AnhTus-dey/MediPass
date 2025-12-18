"""
VNPT SmartVision Service - FIXED COMPLETE
✅ Fix: Payload sử dụng URL thay vì hash
✅ Fix: Thêm function get_download_url
"""
import requests
import json
from typing import Optional, Dict, Any, List
from datetime import datetime
import os


class VNPTSmartVisionConfig:
    """VNPT SmartVision Configuration"""
    BASE_URL = "https://api.idg.vnpt.vn"
    FILE_SERVICE_URL = f"{BASE_URL}/file-service/v1"
    DATA_SERVICE_URL = f"{BASE_URL}/data-service/v1/smartvision"
    PROXY_SERVICE_URL = f"{BASE_URL}/proxy-service"
    
    TOKEN_ID = os.getenv("VNPT_TOKEN_ID", "")
    TOKEN_KEY = os.getenv("VNPT_TOKEN_KEY", "")
    AUTHORIZATION = os.getenv("VNPT_AUTHORIZATION", "")
    MAC_ADDRESS = "MEDIPASS-VISION-001"
    
    TIMEOUT = 30


class VNPTSmartVisionService:
    """VNPT SmartVision Service - Complete Implementation"""
    
    def __init__(self):
        self.config = VNPTSmartVisionConfig()
    
    def _get_headers(self) -> Dict[str, str]:
        """Get request headers"""
        return {
            "Authorization": self.config.AUTHORIZATION,
            "Token-id": self.config.TOKEN_ID,
            "Token-key": self.config.TOKEN_KEY,
            "mac-address": self.config.MAC_ADDRESS,
            "Content-Type": "application/json"
        }
    
    # ============================================
    # UPLOAD IMAGE
    # ============================================
    
    async def upload_image(self, image_data: bytes, title: str = "Vision Analysis") -> Dict[str, Any]:
        """Upload image for analysis"""
        try:
            endpoint = f"{self.config.FILE_SERVICE_URL}/addFile"
            
            files = {
                "file": ("image.jpg", image_data, "image/jpeg")
            }
            
            data = {
                "title": title,
                "description": "SmartVision analysis"
            }
            
            headers = {
                "Token-id": self.config.TOKEN_ID,
                "Token-key": self.config.TOKEN_KEY,
                "Authorization": self.config.AUTHORIZATION,
                "mac-address": self.config.MAC_ADDRESS
            }
            
            response = requests.post(
                endpoint,
                headers=headers,
                files=files,
                data=data,
                timeout=self.config.TIMEOUT
            )
            
            if response.status_code == 200:
                data = response.json()
                obj = data.get("object", {})
                
                return {
                    "success": True,
                    "hash": obj.get("hash"),
                    "file_id": obj.get("id")
                }
            else:
                return {
                    "success": False,
                    "error": f"Upload failed: {response.status_code}"
                }
        except Exception as e:
            return {"success": False, "error": str(e)}
    
    # ============================================
    # ✅ FIX: GET DOWNLOAD URL FROM HASH
    # ============================================
    
    async def get_download_url(self, file_hash: str) -> Dict[str, Any]:
        """
        ✅ NEW: Lấy download URL từ hash
        Bước bắt buộc trước khi gọi detect APIs
        """
        try:
            endpoint = f"{self.config.PROXY_SERVICE_URL}/url-file"
            
            params = {
                "hash": file_hash
            }
            
            response = requests.get(
                endpoint,
                headers=self._get_headers(),
                params=params,
                timeout=self.config.TIMEOUT
            )
            
            if response.status_code == 200:
                data = response.json()
                url = data.get("url", "")
                
                return {
                    "success": True,
                    "url": url
                }
            else:
                return {
                    "success": False,
                    "error": f"Get URL failed: {response.status_code}"
                }
        except Exception as e:
            return {"success": False, "error": str(e)}
    
    # ============================================
    # ✅ FIX: DETECT PEOPLE
    # ============================================
    
    async def detect_people(self, image_hash: str) -> Dict[str, Any]:
        """
        ✅ FIX: Detect people - sử dụng URL thay vì hash
        """
        try:
            # Step 1: Get download URL from hash
            url_result = await self.get_download_url(image_hash)
            if not url_result.get("success"):
                return url_result
            
            image_url = url_result["url"]
            
            # Step 2: Call detect API với URL
            endpoint = f"{self.config.DATA_SERVICE_URL}/detect-people"
            
            # ✅ FIX: Payload sử dụng "data" với URL
            payload = {
                "data": image_url
            }
            
            response = requests.post(
                endpoint,
                headers=self._get_headers(),
                json=payload,
                timeout=self.config.TIMEOUT
            )
            
            if response.status_code == 200:
                data = response.json()
                result = data.get("object", {})
                info = result.get("info", {})
                
                return {
                    "success": True,
                    "data": {
                        "people_count": len(info.get("human_bboxs", [])),
                        "detections": info.get("human_bboxs", []),
                        "scores": info.get("human_scores", []),
                        "classes": info.get("human_class", []),
                        "timestamp": result.get("time")
                    }
                }
            else:
                return {
                    "success": False,
                    "error": f"People detection failed: {response.status_code}",
                    "message": response.text[:500]
                }
        except Exception as e:
            return {"success": False, "error": str(e)}
    
    # ============================================
    # ✅ FIX: DETECT VEHICLE
    # ============================================
    
    async def detect_vehicle(self, image_hash: str, max_objects: int = 10) -> Dict[str, Any]:
        """
        ✅ FIX: Detect vehicles - sử dụng URL thay vì hash
        """
        try:
            # Step 1: Get download URL
            url_result = await self.get_download_url(image_hash)
            if not url_result.get("success"):
                return url_result
            
            image_url = url_result["url"]
            
            # Step 2: Call detect API
            endpoint = f"{self.config.DATA_SERVICE_URL}/detect-vehicle"
            
            # ✅ FIX: Payload với URL
            payload = {
                "data": image_url
            }
            
            response = requests.post(
                endpoint,
                headers=self._get_headers(),
                json=payload,
                timeout=self.config.TIMEOUT
            )
            
            if response.status_code == 200:
                data = response.json()
                result = data.get("object", {})
                info = result.get("info", {})
                
                # Parse vehicle types
                vehicle_classes = info.get("vehicle_classes", [])
                class_map = {0: "motor", 1: "car", 2: "bus", 3: "truck", 4: "bicycle"}
                vehicle_types = [class_map.get(int(c), "unknown") for c in vehicle_classes]
                
                return {
                    "success": True,
                    "data": {
                        "total_vehicles": len(info.get("vehicle_coords", [])),
                        "detections": info.get("vehicle_coords", []),
                        "vehicle_types": vehicle_types,
                        "vehicle_probs": info.get("vehicle_probs", []),
                        "license_plates": info.get("lpr", []),
                        "lp_probs": info.get("lp_probs", []),
                        "timestamp": result.get("time")
                    }
                }
            else:
                return {
                    "success": False,
                    "error": f"Vehicle detection failed: {response.status_code}"
                }
        except Exception as e:
            return {"success": False, "error": str(e)}
    
    # ============================================
    # ✅ FIX: DETECT FACE
    # ============================================
    
    async def detect_face(self, image_hash: str) -> Dict[str, Any]:
        """
        ✅ FIX: Detect faces - sử dụng URL thay vì hash
        """
        try:
            # Step 1: Get download URL
            url_result = await self.get_download_url(image_hash)
            if not url_result.get("success"):
                return url_result
            
            image_url = url_result["url"]
            
            # Step 2: Call detect API
            endpoint = f"{self.config.DATA_SERVICE_URL}/detect-face"
            
            # ✅ FIX: Payload với URL
            payload = {
                "data": image_url
            }
            
            response = requests.post(
                endpoint,
                headers=self._get_headers(),
                json=payload,
                timeout=self.config.TIMEOUT
            )
            
            if response.status_code == 200:
                data = response.json()
                result = data.get("object", {})
                info = result.get("info", {})
                
                return {
                    "success": True,
                    "data": {
                        "face_count": len(info.get("face_bboxs", [])),
                        "detections": info.get("face_bboxs", []),
                        "scores": info.get("face_scores", []),
                        "landmarks": info.get("face_landmarks", []),
                        "embeddings": info.get("face_embeddings", ""),
                        "timestamp": result.get("time")
                    }
                }
            else:
                return {
                    "success": False,
                    "error": f"Face detection failed: {response.status_code}"
                }
        except Exception as e:
            return {"success": False, "error": str(e)}
    
    # ============================================
    # MEDIPASS USE CASES
    # ============================================
    
    async def analyze_waiting_room(self, image_data: bytes) -> Dict[str, Any]:
        """
        ✅ COMPLETE: Analyze waiting room with proper flow
        """
        try:
            # 1. Upload image
            upload_result = await self.upload_image(image_data, "Waiting Room")
            if not upload_result.get("success"):
                return upload_result
            
            image_hash = upload_result["hash"]
            
            # 2. Detect people (đã fix)
            people_result = await self.detect_people(image_hash)
            
            if people_result.get("success"):
                people_count = people_result["data"]["people_count"]
                
                # Determine crowding level
                if people_count == 0:
                    status = "empty"
                    message = "Phòng chờ trống"
                elif people_count <= 5:
                    status = "low"
                    message = "Phòng chờ ít người"
                elif people_count <= 15:
                    status = "moderate"
                    message = "Phòng chờ đông vừa"
                else:
                    status = "crowded"
                    message = "Phòng chờ đông người"
                
                return {
                    "success": True,
                    "data": {
                        "people_count": people_count,
                        "status": status,
                        "message": message,
                        "detections": people_result["data"]["detections"]
                    }
                }
            else:
                return people_result
        except Exception as e:
            return {"success": False, "error": str(e)}
    
    async def parking_lot_monitoring(self, image_data: bytes) -> Dict[str, Any]:
        """
        ✅ COMPLETE: Monitor parking lot with proper flow
        """
        try:
            # 1. Upload
            upload_result = await self.upload_image(image_data, "Parking Lot")
            if not upload_result.get("success"):
                return upload_result
            
            image_hash = upload_result["hash"]
            
            # 2. Detect vehicles (đã fix)
            vehicle_result = await self.detect_vehicle(image_hash)
            
            if vehicle_result.get("success"):
                vehicle_count = vehicle_result["data"]["total_vehicles"]
                vehicle_types = vehicle_result["data"]["vehicle_types"]
                
                # Count by type
                type_counts = {}
                for v_type in vehicle_types:
                    type_counts[v_type] = type_counts.get(v_type, 0) + 1
                
                return {
                    "success": True,
                    "data": {
                        "total_vehicles": vehicle_count,
                        "vehicle_types": type_counts,
                        "detections": vehicle_result["data"]["detections"],
                        "license_plates": vehicle_result["data"]["license_plates"],
                        "message": f"Phát hiện {vehicle_count} phương tiện"
                    }
                }
            else:
                return vehicle_result
        except Exception as e:
            return {"success": False, "error": str(e)}
    
    async def verify_patient_identity(self, image_data: bytes) -> Dict[str, Any]:
        """
        ✅ COMPLETE: Verify single person for identity check
        """
        try:
            # Upload
            upload_result = await self.upload_image(image_data, "Identity Check")
            if not upload_result.get("success"):
                return upload_result
            
            image_hash = upload_result["hash"]
            
            # Detect face (đã fix)
            face_result = await self.detect_face(image_hash)
            
            if face_result.get("success"):
                face_count = face_result["data"]["face_count"]
                
                if face_count == 0:
                    return {
                        "success": False,
                        "error": "No face detected",
                        "message": "Không phát hiện khuôn mặt"
                    }
                elif face_count == 1:
                    return {
                        "success": True,
                        "data": {
                            "face_detected": True,
                            "detections": face_result["data"]["detections"],
                            "landmarks": face_result["data"]["landmarks"],
                            "message": "Phát hiện 1 khuôn mặt"
                        }
                    }
                else:
                    return {
                        "success": False,
                        "error": "Multiple faces detected",
                        "message": f"Phát hiện {face_count} khuôn mặt. Vui lòng chỉ có 1 người trong ảnh."
                    }
            else:
                return face_result
        except Exception as e:
            return {"success": False, "error": str(e)}
    
    async def count_people_in_queue(self, queue_image: bytes, location: str = "Registration") -> Dict[str, Any]:
        """
        ✅ COMPLETE: Count people in queue
        """
        try:
            upload_result = await self.upload_image(queue_image, f"Queue {location}")
            if not upload_result.get("success"):
                return upload_result
            
            people_result = await self.detect_people(upload_result["hash"])
            
            if people_result.get("success"):
                count = people_result["data"]["people_count"]
                
                # Estimate wait time (5 min per person)
                estimated_wait = count * 5
                
                return {
                    "success": True,
                    "data": {
                        "queue_count": count,
                        "location": location,
                        "estimated_wait_minutes": estimated_wait,
                        "message": f"Có {count} người đang xếp hàng tại {location}"
                    }
                }
            else:
                return people_result
        except Exception as e:
            return {"success": False, "error": str(e)}


# Global instance
vnpt_smartvision_service = VNPTSmartVisionService()