import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ArtistsService } from '../../services/ArtistService';
import { Artist } from '../../models/artist.model';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-artist',
  templateUrl: './artist.component.html',
  styleUrls: ['./artist.component.css'],
  imports : [ReactiveFormsModule,CommonModule]
})
export class ArtistComponent {

  artistForm: FormGroup;
  message: string = '';

  constructor(private fb: FormBuilder, private artistService: ArtistsService) {
    this.artistForm = this.fb.group({
      spotifyId: ['', Validators.required],
      name: ['', Validators.required],
      imageUrl: [''],
      popularity: [0, [Validators.required, Validators.min(0), Validators.max(100)]]
    });
  }

  onSubmit() {
    if (this.artistForm.valid) {
      const newArtist: Artist = this.artistForm.value;
      this.artistService.createArtist(newArtist).subscribe({
        next: (artist) => {
          this.message = `Artiste "${artist.name}" ajouté avec succès !`;
          this.artistForm.reset({ popularity: 0 }); // reset formulaire
        },
        error: (err) => {
          console.error(err);
          this.message = 'Erreur lors de l’ajout de l’artiste.';
        }
      });
    }
  }
}
