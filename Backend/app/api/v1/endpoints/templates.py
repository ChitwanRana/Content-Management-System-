# from fastapi import APIRouter, Depends, HTTPException
# from sqlalchemy.orm import Session
# from uuid import UUID

# from app.db.debs import get_db
# from app.models.cms import Template
# from app.schemas.cms import TemplateCreate,TemplateRead
# from app.services.validators.template_validator import validate_template_schema

# # (Optional) restrict to admin later
# # from app.dependencies.auth import get_current_user

# router = APIRouter(prefix="/templates", tags=["Templates"])
# @router.post("/", response_model=TemplateRead)
# def create_template(
#     data: TemplateCreate,   
#     db: Session = Depends(get_db)
# ):
#     try:
#         validate_template_schema(data.schema_definition)

#         template = Template(
#             name=data.name,
#             schema=data.schema_definition
#         )

#         db.add(template)
#         db.commit()
#         db.refresh(template)

#         return template

#     except Exception as e:
#         raise HTTPException(status_code=400, detail=str(e))
    
# @router.get("/", response_model=list[TemplateRead])
# def list_templates(db: Session = Depends(get_db)):
#     return db.query(Template).all()

# @router.get("/{template_id}", response_model=TemplateRead)
# def get_template(template_id: UUID, db: Session = Depends(get_db)):
#     template = db.query(Template).filter(Template.id == template_id).first()

#     if not template:
#         raise HTTPException(status_code=404, detail="Template not found")

#     return template

# @router.delete("/{template_id}")
# def delete_template(template_id: UUID, db: Session = Depends(get_db)):
#     template = db.query(Template).filter(Template.id == template_id).first()

#     if not template:
#         raise HTTPException(status_code=404, detail="Template not found")

#     db.delete(template)
#     db.commit()

#     return {"message": "Template deleted successfully"}

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from uuid import UUID

from app.db.debs import get_db
from app.models.cms import Template
from app.schemas.cms import TemplateCreate, TemplateRead
from app.services.validators.template_validator import validate_template_schema


# (Optional) restrict to admin later
# from app.dependencies.auth import get_current_user

router = APIRouter(prefix="/templates", tags=["Templates"])

@router.post("/", response_model=TemplateRead)
async def create_template(
    data: TemplateCreate,
    db: Session = Depends(get_db)
):
    try:
        validate_template_schema(data.schema_definition)

        template = Template(
            name=data.name,
            schema=data.schema_definition
        )

        db.add(template)
        db.commit()
        db.refresh(template)

        return template

    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))
    
@router.get("/", response_model=list[TemplateRead])
async def list_templates(db: Session = Depends(get_db)):
    return db.query(Template).all()

@router.get("/{template_id}", response_model=TemplateRead)
async def get_template(template_id: UUID, db: Session = Depends(get_db)):
    template = db.query(Template).filter(Template.id == template_id).first()

    if not template:
        raise HTTPException(status_code=404, detail="Template not found")

    return template

@router.delete("/{template_id}")
async def delete_template(template_id: UUID, db: Session = Depends(get_db)):
    template = db.query(Template).filter(Template.id == template_id).first()

    if not template:
        raise HTTPException(status_code=404, detail="Template not found")

    db.delete(template)
    db.commit()

    return {"message": "Template deleted successfully"}